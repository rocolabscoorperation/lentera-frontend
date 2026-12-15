"""Import the LENTERA backlog as draft issues in its private GitHub Project."""

import argparse
from collections import Counter
import json
from pathlib import Path
import re
import subprocess


OWNER = "rocolabscoorperation"
PROJECT_NUMBER = 4
BACKLOG = Path(__file__).resolve().parents[1] / "LENTERA-PROJECT-BACKLOG.md"
ASSIGNEES = ("akangromeo", "Boy-Brahmanda03", "krisnajuniartha")
INSTRUMENT_COUNTS = {"INS-02": 11, "INS-03": 7, "INS-04": 8, "INS-05": 9, "INS-06": 13}
INSTRUMENT_HEADING = "### Pertanyaan dan deskripsi opsi dari instrumen"


def read_backlog():
    sections = re.split(r"^## (?=\[[A-Z]+-\d{2}\] )", BACKLOG.read_text(encoding="utf-8"), flags=re.M)
    tasks = {}
    for section in sections[1:]:
        title, metadata = section.split("\n\n", 1)
        key = title.split("]", 1)[0][1:]
        module_line, owner_line, dependency_line, description = metadata.split("\n", 3)
        module = re.fullmatch(r"- Modul \*\*(.+)\*\*", module_line)
        assignee = re.fullmatch(r"- Penanggung jawab \*\*@([\w-]+)\*\*", owner_line)
        dependency_line = dependency_line.removeprefix("- Dependensi ")
        dependencies = [] if dependency_line == "—" else dependency_line.split(", ")
        if not module or not assignee or key in tasks or "### Kriteria penerimaan" not in description:
            raise ValueError(f"Format task tidak valid untuk {key}")
        marker = f"<!-- lentera-backlog:{key} -->"
        body = f"{marker}\n\n- Dependensi {dependency_line}\n\n{description.strip()}"
        tasks[key] = {
            "title": title, "module": module[1], "assignee": assignee[1],
            "dependencies": dependencies, "body": body, "marker": marker,
        }

    if Counter(task["assignee"] for task in tasks.values()) != Counter(dict.fromkeys(ASSIGNEES, 6)):
        raise ValueError("Backlog harus memuat enam task untuk setiap anggota.")
    for key, task in tasks.items():
        if key in task["dependencies"] or set(task["dependencies"]) - tasks.keys():
            raise ValueError(f"Dependensi tidak valid untuk {key}")
    for key, count in INSTRUMENT_COUNTS.items():
        content = tasks[key]["body"].split(INSTRUMENT_HEADING, 1)[1]
        questions = re.split(r"^#### Butir (\d+)\s*$", content, flags=re.M)
        if [int(number) for number in questions[1::2]] != list(range(1, count + 1)):
            raise ValueError(f"Urutan butir tidak valid untuk {key}")
        for question in questions[2::2]:
            if re.findall(r"^- \*\*([1-4])\*\* \S", question, flags=re.M) != list("1234"):
                raise ValueError(f"Deskripsi opsi tidak lengkap untuk {key}")
    return tasks


def graphql(query, **variables):
    response = subprocess.run(
        ["gh", "api", "graphql", "--hostname", "github.com", "--input", "-"],
        input=json.dumps({"query": query, "variables": variables}), text=True,
        capture_output=True, check=False,
    )
    if response.returncode:
        raise RuntimeError(response.stderr.strip() or "Permintaan GitHub gagal.")
    result = json.loads(response.stdout)
    if result.get("errors"):
        raise RuntimeError("; ".join(error["message"] for error in result["errors"]))
    return result["data"]


def load_project():
    result = graphql(
        """
        query($owner: String!, $number: Int!, $me: String!, $boy: String!, $krisna: String!) {
          organization(login: $owner) {
            projectV2(number: $number) {
              id public closed url
              module: field(name: "Modul") { ... on ProjectV2SingleSelectField { id options { id name } } }
              status: field(name: "Status") { ... on ProjectV2SingleSelectField { id options { id name } } }
            }
          }
          me: user(login: $me) { id }
          boy: user(login: $boy) { id }
          krisna: user(login: $krisna) { id }
        }
        """,
        owner=OWNER, number=PROJECT_NUMBER, me=ASSIGNEES[0], boy=ASSIGNEES[1], krisna=ASSIGNEES[2],
    )
    project = (result["organization"] or {}).get("projectV2")
    if not project or project["public"] or project["closed"]:
        raise RuntimeError("Project #4 harus dapat diakses, terbuka, dan privat untuk memuat instrumen.")
    if not all(result[alias] for alias in ("me", "boy", "krisna")):
        raise RuntimeError("GitHub belum mengembalikan seluruh akun penanggung jawab.")
    users = {login: result[alias]["id"] for login, alias in zip(ASSIGNEES, ("me", "boy", "krisna"))}
    return project, users


def read_items(project_id):
    cursor = None
    items = []
    while True:
        result = graphql(
            """
            query($project: ID!, $cursor: String) {
              node(id: $project) {
                ... on ProjectV2 {
                  items(first: 50, after: $cursor) {
                    pageInfo { hasNextPage endCursor }
                    nodes {
                      id isArchived
                      module: fieldValueByName(name: "Modul") { ... on ProjectV2ItemFieldSingleSelectValue { name } }
                      status: fieldValueByName(name: "Status") { ... on ProjectV2ItemFieldSingleSelectValue { name } }
                      content {
                        ... on DraftIssue { id title body assignees(first: 100) { nodes { id } } }
                        ... on Issue { title }
                        ... on PullRequest { title }
                      }
                    }
                  }
                }
              }
            }
            """,
            project=project_id, cursor=cursor,
        )["node"]["items"]
        items.extend(result["nodes"])
        page = result["pageInfo"]
        if not page["hasNextPage"]:
            return items
        cursor = page["endCursor"]


def match_item(items, key, task):
    matches = []
    for item in items:
        content = item["content"] or {}
        if task["marker"] in content.get("body", "") or content.get("title", "").startswith(f"[{key}] "):
            matches.append(item)
    if len(matches) > 1:
        raise RuntimeError(f"{key} memiliki lebih dari satu item di Project.")
    if not matches:
        return None
    item = matches[0]
    content = item["content"]
    if item["isArchived"] or task["marker"] not in content.get("body", ""):
        raise RuntimeError(f"{key} sudah dipakai oleh item arsip atau item di luar impor ini.")
    if key in INSTRUMENT_COUNTS:
        expected_content = task["body"].split(INSTRUMENT_HEADING, 1)[1].strip()
        if expected_content not in content["body"]:
            raise RuntimeError(f"Teks instrumen pada draft {key} berbeda dari backlog.")
    return item


def set_option(project_id, item_id, field_id, option_id):
    graphql(
        """
        mutation($input: UpdateProjectV2ItemFieldValueInput!) {
          updateProjectV2ItemFieldValue(input: $input) { projectV2Item { id } }
        }
        """,
        input={"projectId": project_id, "itemId": item_id, "fieldId": field_id,
               "value": {"singleSelectOptionId": option_id}},
    )


def import_tasks(tasks):
    project, users = load_project()
    module_field, status_field = project["module"], project["status"]
    modules = {option["name"]: option["id"] for option in (module_field or {}).get("options", [])}
    statuses = {option["name"].casefold(): option["id"] for option in (status_field or {}).get("options", [])}
    if {task["module"] for task in tasks.values()} - modules.keys() or "todo" not in statuses:
        raise RuntimeError("Opsi Modul atau Status Todo belum lengkap di Project.")

    items = read_items(project["id"])
    existing = {key: match_item(items, key, task) for key, task in tasks.items()}
    for key, task in tasks.items():
        item = existing[key]
        assignee_id = users[task["assignee"]]
        if item is None:
            item = graphql(
                """
                mutation($input: AddProjectV2DraftIssueInput!) {
                  addProjectV2DraftIssue(input: $input) { projectItem { id } }
                }
                """,
                input={"projectId": project["id"], "title": task["title"],
                       "body": task["body"], "assigneeIds": [assignee_id]},
            )["addProjectV2DraftIssue"]["projectItem"]
        else:
            draft = item["content"]
            assigned = [assignee["id"] for assignee in draft["assignees"]["nodes"]]
            if assignee_id not in assigned:
                graphql(
                    """
                    mutation($input: UpdateProjectV2DraftIssueInput!) {
                      updateProjectV2DraftIssue(input: $input) { draftIssue { id } }
                    }
                    """,
                    input={"draftIssueId": draft["id"], "assigneeIds": [*assigned, assignee_id]},
                )

        if (item.get("module") or {}).get("name") != task["module"]:
            set_option(project["id"], item["id"], module_field["id"], modules[task["module"]])
        if not item.get("status"):
            set_option(project["id"], item["id"], status_field["id"], statuses["todo"])
        print(f"Diimpor atau ditemukan {key}")

    items = read_items(project["id"])
    for key, task in tasks.items():
        item = match_item(items, key, task)
        previous = (existing[key] or {}).get("status")
        expected = ((previous or {}).get("name") or "Todo").casefold()
        if (not item or (item["module"] or {}).get("name") != task["module"]
                or ((item["status"] or {}).get("name") or "").casefold() != expected
                or users[task["assignee"]] not in {user["id"] for user in item["content"]["assignees"]["nodes"]}):
            raise RuntimeError(f"Verifikasi Project gagal untuk {key}")
    print(f"{len(tasks)} task terverifikasi di {project['url']}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--apply", action="store_true", help="Impor ke GitHub Project #4")
    args = parser.parse_args()
    try:
        tasks = read_backlog()
        if args.apply:
            import_tasks(tasks)
        else:
            for task in tasks.values():
                print(f"{task['title']}  |  {task['module']}  |  @{task['assignee']}")
            count = sum(INSTRUMENT_COUNTS.values())
            print(f"{len(tasks)} task, {count} butir, dan {4 * count} deskripsi opsi tervalidasi.")
    except (KeyError, IndexError, OSError, RuntimeError, ValueError) as error:
        parser.exit(1, f"Impor gagal. {error}\n")


if __name__ == "__main__":
    main()
