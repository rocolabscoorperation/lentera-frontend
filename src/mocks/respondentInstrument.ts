/**
 * Fixture instrumen versi responden untuk mode mock.
 * Teks disalin dari tabel C.1–C.5 pada
 * `references/Instrumen Rekomendasi Penentuan Keputusan Versi Responden (WEB DEVELOPER).docx`.
 * Urutan opsi mengikuti kolom skor 1–4. Ubah teks hanya jika dokumen sumber berubah.
 */
export interface RespondentInstrumentSection {
  category: string
  items: { question: string; options: [string, string, string, string] }[]
}

export const respondentInstrument: RespondentInstrumentSection[] = [
  {
    category: 'Kemampuan Komunikasi dan Interaksi Sosial',
    items: [
      {
        question: 'Bagaimana kemampuan anak dalam menoleh ke arah asal suara ketika namanya dipanggil?',
        options: [
          'Anak belum menoleh ketika namanya dipanggil, meskipun kepalanya sudah diarahkan ke sumber suara',
          'Anak baru menoleh ke asal suara bila kepala/dagunya diarahkan langsung dengan tangan',
          'Anak menoleh setelah diberi bantuan ringan, misalnya namanya dipanggil berulang kali, bahunya ditepuk, atau orang tua melambaikan tangan',
          'Anak langsung menoleh ke arah sumber suara hanya dengan dipanggil namanya satu kali',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam melaksanakan instruksi satu langkah, misalnya "duduk"?',
        options: [
          'Anak belum melaksanakan instruksi, meskipun sudah dituntun, anak malah menolak, berlari, atau tidak merespons sama sekali',
          'Anak baru melaksanakan instruksi bila dibantu secara fisik, misalnya dituntun ke kursi atau didudukkan langsung oleh orang tua',
          'Anak melaksanakan instruksi setelah diberi bantuan ringan, misalnya instruksi diulang, ditunjukkan kursinya, kursinya ditepuk, atau diberi contoh gerakan duduk',
          'Anak langsung melaksanakan instruksi hanya dengan diberi perintah lisan satu kali, tanpa isyarat apa pun',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam menyampaikan keinginan melalui cara komunikasinya?',
        options: [
          'Anak belum menyampaikan keinginan dengan cara apa pun, meskipun sudah dibantu. Anak menangis, tantrum, atau diam saja',
          'Anak baru menyampaikan keinginan bila dibantu secara fisik, misalnya tangannya dituntun untuk menunjuk, memberikan kartu gambar, atau menekan tombol alat bantu komunikasi',
          'Anak menyampaikan keinginan setelah diberi bantuan ringan, misalnya ditanya "mau apa?", diberi pilihan benda, diberi contoh kata, atau dipancing dengan suku kata awal ("ma…" untuk "makan")',
          'Anak menyampaikan keinginan atas inisiatif sendiri, tanpa ditanya atau dibantu, dengan cara komunikasinya, misalnya kata, isyarat, menunjuk, gambar, atau alat bantu',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam menyampaikan penolakan secara jelas melalui cara komunikasinya?',
        options: [
          'Anak belum menyampaikan penolakan secara jelas, meskipun sudah dibantu. Saat tidak mau, anak menangis, tantrum, berteriak, memukul, melempar benda, atau lari menghindar',
          'Anak baru menyampaikan penolakan bila dibantu secara fisik, misalnya tangannya dituntun untuk mendorong benda menjauh, kepalanya dibantu menggeleng, atau tangannya diarahkan ke kartu/tombol "tidak"',
          'Anak menyampaikan penolakan setelah diberi bantuan ringan, misalnya ditanya "mau atau tidak?", diberi contoh menggeleng atau mengucapkan "tidak", ditunjukkan kartu "tidak", atau dipancing dengan suku kata awal ("ti…")',
          'Anak menyampaikan penolakan atas inisiatif sendiri dengan cara yang jelas, misalnya mengatakan "tidak/nggak mau", menggeleng, mendorong benda pelan, atau memakai kartu/alat bantu, tanpa ditanya atau dibantu',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam menyampaikan pesan secara konsisten sehingga dapat dipahami oleh orang di luar lingkungan terdekatnya?',
        options: [
          'Pesan anak belum dapat dipahami oleh orang di luar lingkungan terdekat, meskipun sudah dibantu dijelaskan oleh orang tua',
          'Pesan anak baru dapat dipahami orang lain bila orang tua menerjemahkan atau menjelaskan sepenuhnya, misalnya "maksudnya dia minta minum"',
          'Pesan anak dapat dipahami orang lain dengan sedikit bantuan, misalnya anak diminta mengulang, orang tua memberi petunjuk singkat, atau orang lain perlu melihat situasi/benda yang dimaksud',
          'Pesan anak langsung dapat dipahami oleh orang di luar lingkungan terdekat, misalnya guru, tetangga, atau kerabat yang jarang bertemu, tanpa perlu diterjemahkan atau dijelaskan orang tua',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam meminta bantuan ketika mengalami kesulitan, misalnya saat tidak dapat membuka kemasan?',
        options: [
          'Anak belum meminta bantuan meskipun sudah dibantu. Saat kesulitan, anak menyerah dan meninggalkan benda, menangis, tantrum, menggigit atau membanting kemasan tanpa melibatkan orang lain',
          'Anak baru meminta bantuan bila dibantu secara fisik, misalnya tangannya dituntun untuk memberikan kemasan ke orang tua, menyentuh tangan orang tua, atau menekan kartu/tombol "tolong"',
          'Anak meminta bantuan setelah diberi bantuan ringan, misalnya orang tua mendekat dan bertanya "perlu dibantu?", mengulurkan tangan, memberi contoh ucapan "tolong", atau memancing dengan suku kata awal ("to…")',
          'Anak meminta bantuan atas inisiatif sendiri, misalnya mendatangi orang tua sambil menyodorkan kemasan, mengatakan "tolong/buka", memberi isyarat, atau memakai kartu/alat bantu, tanpa ditanya atau dibantu',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam meminta orang lain mengulangi informasi ketika belum memahami instruksi?',
        options: [
          'Anak belum meminta pengulangan meskipun sudah dibantu. Saat tidak paham, anak diam saja, pergi, melakukan hal yang salah, atau menebak-nebak',
          'Anak baru meminta pengulangan bila dibantu secara fisik, misalnya tangannya dituntun untuk menyentuh lengan orang tua atau menekan kartu/tombol "ulangi"',
          'Anak meminta pengulangan setelah diberi bantuan ringan, misalnya ditanya "sudah paham?" atau "mau diulang?", diberi contoh ucapan "apa?", atau dipancing dengan suku kata awal ("u…" untuk "ulang")',
          'Anak meminta pengulangan atas inisiatif sendiri, misalnya mengatakan "apa?", "hah?", "ulang", atau "nggak ngerti", memberi isyarat, atau memakai kartu/alat bantu, tanpa ditanya atau dibantu',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam memberikan respons ketika disapa oleh orang lain?',
        options: [
          'Anak belum merespons sapaan meskipun sudah dibantu. Anak diam saja, tidak melihat orang yang menyapa, berpaling, bersembunyi, atau pergi',
          'Anak baru merespons sapaan bila dibantu secara fisik, misalnya tangannya digerakkan untuk melambai, diarahkan untuk salim, atau tubuhnya dihadapkan ke orang yang menyapa',
          'Anak merespons sapaan setelah diberi bantuan ringan, misalnya diingatkan "ayo, dadah", diberi contoh melambai oleh orang tua, sapaan diulang, atau orang yang menyapa mendekat dan masuk ke bidang pandangnya',
          'Anak langsung merespons sapaan atas inisiatif sendiri, misalnya melambai, mengucapkan "hai/halo", tersenyum sambil melihat orang yang menyapa, salim, atau tos, tanpa diingatkan atau dibantu',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam menunjukkan respons ketika orang lain mengajaknya melakukan suatu aktivitas?',
        options: [
          'Anak belum merespons ajakan meskipun sudah dibantu. Anak tetap asyik dengan kegiatannya sendiri, tidak melihat orang yang mengajak, berpaling, atau pergi',
          'Anak baru merespons ajakan bila dibantu secara fisik, misalnya dituntun ke tempat aktivitas, tangannya dipegang dan diarahkan ke benda/mainan, atau tubuhnya dihadapkan ke orang yang mengajak',
          'Anak merespons ajakan setelah diberi bantuan ringan, misalnya ajakan diulang, ditunjukkan benda atau mainan yang akan dipakai, diberi contoh memulai aktivitas, atau orang yang mengajak mendekat dan masuk ke bidang pandangnya',
          'Anak langsung merespons ajakan atas inisiatif sendiri, misalnya mendekat, ikut bergabung, mengangguk, mengatakan "ayo/mau", atau menolak dengan jelas, tanpa perlu diulang atau dibantu',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam bergabung dalam kegiatan kelompok, misalnya bermain bersama?',
        options: [
          'Anak belum bergabung dalam kegiatan kelompok meskipun sudah dibantu. Anak bermain sendiri, menjauh, menangis, menolak didekatkan, atau langsung pergi saat dibawa ke kelompok',
          'Anak baru bergabung bila dibantu secara fisik, misalnya dituntun masuk ke kelompok dan terus didampingi sambil dipegang selama kegiatan',
          'Anak bergabung setelah diberi bantuan ringan, misalnya diajak dan ditunjukkan kelompoknya, diberi mainan/peran tertentu, diberi contoh cara ikut bermain, atau didampingi dari dekat tanpa dipegang',
          'Anak bergabung atas inisiatif sendiri, misalnya mendekati kelompok, ikut bermain, mengikuti giliran atau aturan sederhana, tanpa diajak atau didampingi',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam mengikuti aturan dalam kegiatan bersama?',
        options: [
          'Anak belum mengikuti aturan meskipun sudah dibantu. Anak merebut mainan, tidak mau menunggu giliran, keluar dari kegiatan, memaksakan cara bermainnya sendiri, atau tantrum saat diminta mengikuti aturan',
          'Anak baru mengikuti aturan bila dibantu secara fisik, misalnya dipegang agar tetap menunggu giliran, tangannya dituntun untuk memberikan mainan ke teman, atau dibimbing langsung di setiap langkah permainan',
          'Anak mengikuti aturan setelah diberi bantuan ringan, misalnya diingatkan "tunggu giliran ya", diberi isyarat atau contoh, ditunjukkan kartu gambar/jadwal giliran, atau dipakaikan penanda waktu',
          'Anak mengikuti aturan atas kesadaran sendiri, misalnya menunggu giliran, bergantian memakai mainan, tetap di tempat yang ditentukan, atau mengikuti langkah permainan sederhana, tanpa diingatkan atau dibantu',
        ],
      },
    ],
  },
  {
    category: 'Regulasi Emosi',
    items: [
      {
        question: 'Bagaimana kemampuan anak dalam menunjukkan perasaannya lewat ekspresi yang sesuai dengan situasinya?',
        options: [
          'Anak belum menunjukkan ekspresi yang sesuai situasi meskipun sudah dibantu. Wajah anak datar di hampir semua situasi, atau ekspresinya tidak cocok, misalnya anak malah tertawa saat terjatuh dan kesakitan, atau marah besar saat ditawari hal yang disukai',
          'Ekspresi yang sesuai baru muncul bila orang tua mencontohkan secara langsung lalu anak menirukannya, misalnya orang tua memperagakan wajah senang sambil berkata "senang!" dan anak ikut tersenyum',
          'Ekspresi yang sesuai muncul setelah diberi petunjuk ringan, misalnya anak ditanya "kamu senang ya?", ditunjukkan kartu gambar emosi, atau diingatkan tentang situasinya ("kuenya enak ya")',
          'Anak menunjukkan ekspresi yang sesuai situasi secara spontan, misalnya tersenyum atau tertawa saat senang, cemberut atau menangis saat sedih atau sakit, dan terlihat kesal saat keinginannya tidak terpenuhi, tanpa dicontohkan atau dipancing',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam menyebutkan nama emosi yang tepat pada sebuah gambar?',
        options: [
          'Anak belum menyebutkan nama emosi yang tepat meskipun sudah dibantu. Anak malah diam, menjawab salah, menirukan pertanyaan, atau menyebutkan hal lain yang ada di gambar (misalnya "orang", "mata")',
          'Anak baru menyebutkan nama emosi bila orang tua mengucapkan jawabannya lebih dulu lalu anak menirukan, misalnya orang tua berkata "sedih" dan anak ikut berkata "sedih"',
          'Anak menyebutkan nama emosi setelah diberi bantuan ringan, misalnya dipancing dengan suku kata awal ("se…"), diberi pilihan ("senang atau sedih?"), atau diberi petunjuk tentang gambar ("lihat, dia menangis")',
          'Anak langsung menyebutkan nama emosi yang tepat ketika ditanya "ini perasaannya apa?", tanpa perlu dicontohkan, dipancing, atau diberi pilihan',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam berpindah ke kegiatan berikutnya setelah diberi instruksi?',
        options: [
          'Anak belum mampu berpindah kegiatan, meskipun sudah dibantu. Anak tetap bertahan pada kegiatannya, atau baru mau pindah setelah tantrum, menangis keras dalam waktu lama, menjatuhkan diri, memukul, membanting benda, atau kabur',
          'Anak baru berpindah kegiatan bila dibantu secara fisik, misalnya dituntun, digendong, atau mainannya diambil sambil anak diarahkan ke kegiatan berikutnya',
          'Anak berpindah kegiatan setelah diberi bantuan ringan, misalnya diberi peringatan sebelumnya ("5 menit lagi ya"), hitung mundur, timer, ditunjukkan jadwal bergambar, diberi benda dari kegiatan berikutnya, atau instruksinya diulang',
          'Anak langsung berpindah ke kegiatan berikutnya setelah diberi instruksi satu kali, tanpa penolakan berlebihan dan tanpa bantuan lain',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam menerima perubahan jadwal yang diberitahukan lebih dulu?',
        options: [
          'Anak belum mampu menerima perubahan jadwal meskipun sudah diberi tahu dan dibantu. Anak tantrum, menangis lama, menyakiti diri, terus menuntut jadwal semula, atau gerakan berulangnya (misalnya mengepak tangan, bergoyang) meningkat tajam',
          'Anak baru dapat menerima perubahan bila didampingi dan ditenangkan secara langsung terus-menerus, misalnya dipeluk, dipangku, atau dipegang tangannya sambil ditenangkan sampai mau menjalani jadwal baru',
          'Anak menerima perubahan setelah diberi bantuan ringan, misalnya perubahan dijelaskan ulang, ditunjukkan pada jadwal bergambar, diberi pilihan, atau diizinkan membawa benda kesukaannya',
          'Anak menerima perubahan jadwal cukup dengan diberi tahu sebelumnya, tanpa tampak sangat tertekan dan tanpa bantuan lain',
        ],
      },
      {
        question: 'Ketika cara menenangkan dirinya sendiri belum berhasil, bagaimana kemampuan anak dalam memberi tanda bahwa ia butuh bantuan?',
        options: [
          'Anak belum memberi tanda butuh bantuan meskipun sudah dibantu. Saat emosinya memuncak, anak terus tantrum, menyendiri sambil menangis, menyakiti diri, membanting benda, atau menolak didekati',
          'Anak baru memberi tanda butuh bantuan bila dibantu secara fisik, misalnya dituntun mendekat ke orang dewasa, atau tangannya diarahkan ke kartu "tolong/peluk"',
          'Anak memberi tanda butuh bantuan setelah diberi bantuan ringan, misalnya orang dewasa mendekat dan bertanya "mau dibantu?" atau "mau dipeluk?", membuka tangan menawarkan pelukan, atau menunjukkan kartu bantuan/kartu emosi',
          'Anak memberi tanda butuh bantuan atas inisiatif sendiri, misalnya mendekati orang dewasa yang dipercaya, menarik tangannya, minta dipeluk atau dipangku, mengatakan "tolong", atau menunjukkan kartu/alat bantu, tanpa ditanya atau dibantu',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam menerima penenangan dari orang dewasa yang dipercaya hingga emosinya mereda?',
        options: [
          'Emosi anak belum mereda meskipun sudah ditenangkan dengan berbagai cara. Anak menolak didekati, mendorong atau memukul orang yang menenangkan, atau terus tantrum dan menangis',
          'Emosi anak baru mereda dengan penenangan yang intensif dan lama, misalnya harus dipeluk erat atau digendong dalam waktu lama, dibawa pindah ke tempat lain, atau ditenangkan oleh lebih dari satu orang',
          'Emosi anak mereda dengan penenangan sedang, misalnya dipeluk atau dipangku sebentar, diusap punggungnya, diberi benda kesukaan, atau diajak ke pojok tenang',
          'Emosi anak cepat mereda hanya dengan penenangan sederhana, misalnya mendengar kata-kata menenangkan, sentuhan singkat, atau kehadiran orang dewasa di dekatnya',
        ],
      },
      {
        question: 'Setelah tantrum, berapa lama biasanya anak membutuhkan waktu hingga kembali tenang?',
        options: [
          'Anak membutuhkan waktu lebih dari 30 menit untuk kembali tenang setelah tantrum',
          'Anak membutuhkan waktu sekitar 15 sampai 30 menit untuk kembali tenang',
          'Anak membutuhkan waktu sekitar 5 sampai 15 menit untuk kembali tenang',
          'Anak dapat kembali tenang dalam waktu kurang dari 5 menit',
        ],
      },
    ],
  },
  {
    category: 'Kemandirian (Activities of Daily Living/ADL)',
    items: [
      {
        question: 'Bagaimana kemampuan anak dalam makan sendiri sampai selesai tanpa disuap (boleh berantakan)?',
        options: [
          'Anak belum makan sendiri meskipun sudah dibantu. Anak harus disuap sepenuhnya, menolak memegang sendok, atau hanya memainkan makanan',
          'Anak baru dapat makan bila tangannya dipegang dan dituntun langsung saat menyendok dan memasukkan makanan ke mulut, atau sebagian besar makanannya masih disuapkan',
          'Anak makan sendiri dengan bantuan ringan, misalnya sendok diletakkan di tangannya, diingatkan "ayo, makan lagi", diberi contoh, dipanggil kembali ke meja makan, atau sesekali dibantu menyendok',
          'Anak makan sendiri dari awal sampai selesai tanpa disuap, dituntun, atau diingatkan, meskipun berantakan',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam minum sendiri dari botol minum?',
        options: [
          'Anak belum minum sendiri dari botol meskipun sudah dibantu. Anak menolak memegang botol, hanya memainkannya, atau harus diminumkan sepenuhnya oleh orang lain',
          'Anak baru dapat minum bila tangannya dipegang dan dituntun langsung untuk mengangkat botol ke mulut, atau botolnya dipegangkan oleh orang tua selama anak minum',
          'Anak minum sendiri dengan bantuan ringan, misalnya botol didekatkan atau diletakkan di tangannya, diingatkan "ayo, minum", diberi contoh, atau botolnya sesekali ditahan agar tidak tumpah',
          'Anak mengambil botol minum, mengangkatnya, dan minum sendiri tanpa dituntun, dipegangkan, atau diingatkan, meskipun sedikit tumpah',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam menunjukkan bahwa ia perlu ke toilet?',
        options: [
          'Anak belum memberi tanda perlu ke toilet meskipun sudah dibantu. Anak langsung buang air di celana/popok, hanya tampak gelisah tanpa menyampaikannya ke orang lain',
          'Anak baru memberi tanda bila dibantu secara fisik, misalnya tangannya dituntun untuk menunjuk kartu gambar toilet, menekan tombol "toilet" pada alat bantu komunikasi, atau menunjuk ke arah kamar mandi',
          'Anak memberi tanda setelah diberi bantuan ringan, misalnya ditanya "mau pipis?", ditunjukkan kartu gambar toilet, diberi contoh isyarat/kata "pipis", atau dipancing dengan suku kata awal ("pi…")',
          'Anak memberi tanda perlu ke toilet atas inisiatif sendiri sebelum buang air, misalnya mengatakan "pipis/pup", memberi isyarat, menunjuk kartu gambar, menarik tangan orang tua ke kamar mandi, atau pergi ke toilet sendiri, tanpa ditanya atau dibantu',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam buang air kecil di toilet?',
        options: [
          'Anak belum buang air kecil di toilet meskipun sudah dibantu. Anak tetap buang air kecil di celana/popok, menolak masuk atau duduk di toilet, atau takut berada di kamar mandi',
          'Anak baru dapat buang air kecil di toilet bila dibantu secara fisik di hampir semua langkah, misalnya dituntun ke toilet, celananya diturunkan dan dinaikkan oleh orang tua, serta didudukkan atau dipegangi selama di toilet',
          'Anak buang air kecil di toilet dengan bantuan ringan, misalnya diantar ke toilet, diberi isyarat atau contoh, ditunjukkan urutan langkah dengan gambar, atau dibantu sedikit saat menurunkan/menaikkan celana',
          'Anak buang air kecil di toilet tanpa dibantu, mulai dari masuk ke toilet, menurunkan celana, buang air kecil, sampai menaikkan celana kembali',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam mandi sendiri?',
        options: [
          'Anak belum mandi sendiri meskipun sudah dibantu. Anak harus dimandikan sepenuhnya, menolak masuk kamar mandi, menolak terkena air atau sabun, atau hanya bermain air',
          'Anak baru dapat mandi bila dibantu secara fisik di hampir semua langkah, misalnya tangannya dipegang dan dituntun saat menyiram badan, menyabuni, membilas, dan mengeringkan badan',
          'Anak mandi sendiri dengan bantuan ringan, misalnya diingatkan langkah berikutnya ("sekarang sabunan"), ditunjukkan urutan langkah dengan gambar, diberi contoh, atau hanya dibantu di bagian yang sulit seperti punggung',
          'Anak mandi sendiri tanpa dibantu, mulai dari menyiram badan, menyabuni, membilas, sampai mengeringkan badan dengan handuk',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam masuk kelas tanpa menangis?',
        options: [
          'Anak belum mampu masuk kelas tanpa menangis meskipun sudah dibantu. Anak menangis keras, tantrum, menolak masuk, memeluk erat orang tua, atau berusaha kabur',
          'Anak baru dapat masuk kelas tanpa menangis bila dibantu secara fisik dan didampingi penuh, misalnya digendong atau dituntun sampai ke dalam kelas, dan orang tua harus ikut masuk menemani',
          'Anak masuk kelas tanpa menangis dengan bantuan ringan, misalnya diberi tahu sebelumnya, diantar sampai pintu kelas, dijemput guru di pintu, diizinkan membawa benda kesayangan, ditunjukkan jadwal bergambar, atau melakukan salam perpisahan dengan orang tua',
          'Anak masuk kelas sendiri tanpa menangis setelah diantar sampai area sekolah, tanpa perlu dituntun, dibujuk, atau ditemani',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam keluar dari sekolah?',
        options: [
          'Anak belum mampu keluar sekolah bersama pendamping meskipun sudah dibantu. Anak berlari menjauh atau ke arah jalan, berkeliaran, menolak pulang, tantrum, atau tidak mau ikut pendampingnya',
          'Anak baru dapat keluar sekolah bila dibantu secara fisik terus-menerus, misalnya harus digandeng erat atau digendong dari kelas sampai ke kendaraan agar tidak lari',
          'Anak keluar sekolah bersama pendamping dengan bantuan ringan, misalnya dipanggil atau dijemput ke dalam kelas, diingatkan "ayo pulang, jalan sama Ibu", ditunjukkan arah, atau digandeng ringan sesekali',
          'Anak menghampiri pendamping atau penjemputnya saat waktu pulang, lalu berjalan keluar sekolah bersamanya dengan tertib tanpa perlu digandeng, diingatkan, atau dibujuk',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam mendekati orang dewasa yang dipercaya (misal guru, pengasuh, orang tua, atau terapis) saat berada dalam bahaya?',
        options: [
          'Anak belum mendekati orang dewasa yang dipercaya saat berada dalam bahaya, meskipun sudah dibantu. Anak membeku di tempat, berlari menjauh tanpa arah, menjerit, tantrum, atau menyakiti diri',
          'Anak baru berada di dekat orang dewasa bila dibantu secara fisik, misalnya dijemput, dituntun, atau digendong oleh orang dewasa tersebut',
          'Anak mendekati orang dewasa setelah diberi bantuan ringan, misalnya dipanggil ("sini, sama Ibu"), orang dewasa membuka tangan menawarkan pelukan, atau orang dewasa mendekat sebagian lalu anak menghampiri',
          'Anak langsung mendekati orang dewasa yang dipercaya atas inisiatif sendiri saat berada dalam bahaya, misalnya berlari menghampiri, memeluk, minta digendong, berlindung di belakangnya, atau memegang tangannya',
        ],
      },
    ],
  },
  {
    category: 'Kesiapan Akademik',
    items: [
      {
        question: 'Bagaimana kemampuan anak dalam menunjuk huruf yang diminta, misalnya "Mana huruf B?"',
        options: [
          'Anak belum menunjuk huruf yang diminta meskipun sudah dibantu. Anak tidak menunjuk, menunjuk sembarangan, menunjuk semua huruf, atau hanya memainkan kartu huruf',
          'Anak baru menunjuk huruf yang benar bila tangannya dipegang dan dituntun langsung ke huruf tersebut',
          'Anak menunjuk huruf yang benar setelah diberi bantuan ringan, misalnya orang tua melirik atau menunjuk ke arah huruf, huruf yang benar didekatkan ke anak, atau pilihan hurufnya dikurangi',
          'Anak langsung menunjuk huruf yang benar di antara beberapa huruf ketika ditanya "Mana huruf …?", tanpa dituntun, diberi isyarat, atau diberi petunjuk lain',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam membaca kata sederhana, misalnya "bola" dan "buku"?',
        options: [
          'Anak belum membaca kata meskipun sudah dibantu. Anak diam, menyebut huruf secara acak, menebak kata lain, atau hanya memainkan kartu kata',
          'Anak baru membaca kata bila orang tua membacakannya lebih dulu lalu anak menirukan, misalnya orang tua berkata "bola" dan anak ikut berkata "bola"',
          'Anak membaca kata setelah diberi bantuan ringan, misalnya dibacakan suku kata pertama ("bo…"), dieja bersama, ditunjuk huruf atau suku katanya satu per satu, atau ditunjukkan gambar benda yang dimaksud',
          'Anak langsung membaca kata dengan benar ketika ditunjukkan kartu kata dan ditanya "Ini bacanya apa?", tanpa dicontohkan, dieja bersama, atau diberi petunjuk lain',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam melakukan kegiatan sesuai gambar yang ditunjukkan, misalnya gambar mandi berarti waktunya mandi?',
        options: [
          'Anak belum melakukan kegiatan sesuai gambar meskipun sudah dibantu. Anak tidak memperhatikan gambar, hanya memainkan kartunya, atau melakukan kegiatan lain yang tidak sesuai',
          'Anak baru melakukan kegiatan sesuai gambar bila dibantu secara fisik, misalnya setelah gambar ditunjukkan, anak dituntun langsung ke tempat kegiatan, seperti ke kamar mandi',
          'Anak melakukan kegiatan sesuai gambar setelah diberi bantuan ringan, misalnya gambar disertai instruksi lisan ("ayo mandi"), orang tua menunjuk ke arah tempat kegiatan, atau diberi benda yang berkaitan (misalnya handuk)',
          'Anak langsung memahami gambar dan memulai kegiatan yang sesuai, misalnya menuju kamar mandi setelah melihat gambar mandi, tanpa instruksi lisan, dituntun, atau diberi petunjuk lain',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam menghitung benda satu per satu sampai 10 sambil menunjuk?',
        options: [
          'Anak belum menghitung benda satu per satu meskipun sudah dibantu. Anak hanya menyebut angka tanpa menunjuk, menunjuk tanpa menyebut angka, angka dan benda yang ditunjuk tidak cocok, atau anak hanya memainkan bendanya',
          'Anak baru dapat menghitung bila tangannya dipegang dan dituntun menunjuk setiap benda, sambil orang tua menyebutkan angkanya lalu anak menirukan',
          'Anak menghitung dengan bantuan ringan, misalnya orang tua menyebut angka pertama atau ikut menghitung bersama, mengingatkan "satu-satu ya", menggeser benda yang sudah dihitung, atau membantu saat anak melewatkan benda atau angka',
          'Anak menghitung 10 benda sendiri sambil menunjuk setiap benda, satu angka untuk satu benda, tanpa ada yang terlewat atau terhitung dua kali, dan tanpa dibantu',
        ],
      },
      {
        question: 'Setelah diberi contoh, bagaimana kemampuan anak dalam menyusun balok?',
        options: [
          'Anak belum mengerjakan tugas sesuai contoh meskipun sudah dibantu. Anak tidak memperhatikan contoh, menyusun sembarangan, menyusun dengan caranya sendiri, melempar balok, atau hanya memainkannya',
          'Anak baru dapat mengerjakan tugas sesuai contoh bila tangannya dipegang dan dituntun langsung untuk mengambil dan meletakkan setiap balok',
          'Anak mengerjakan tugas sesuai contoh dengan bantuan ringan, misalnya contoh diperagakan ulang langkah demi langkah, orang tua menunjuk balok yang tepat, balok diberikan satu per satu, atau anak diingatkan "lihat contohnya" saat mulai keliru',
          'Setelah diberi contoh satu kali, anak langsung menyusun balok sama seperti contoh tanpa dituntun, diulangi contohnya, atau diberi petunjuk lain',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam mulai mengerjakan tugas setelah diberi perintah?',
        options: [
          'Anak belum mulai mengerjakan tugas meskipun sudah dibantu. Anak tetap asyik dengan kegiatan lain, menghindar, pergi dari tempat duduk, menolak, atau tantrum',
          'Anak baru mulai mengerjakan tugas bila dibantu secara fisik, misalnya tangannya dipegang dan dituntun untuk mengambil alat dan melakukan langkah pertama',
          'Anak mulai mengerjakan tugas setelah diberi bantuan ringan, misalnya perintah diulang, orang tua menunjuk alat atau bahan, alat diletakkan di tangan anak, diberi contoh langkah pertama, diberi hitung mundur, atau ditunjukkan kartu "kerja dulu, lalu main"',
          'Anak langsung mulai mengerjakan tugas dalam waktu singkat (kurang dari 10 detik) setelah diberi perintah satu kali, tanpa diulang, dituntun, atau diberi petunjuk lain',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam tetap fokus pada satu kegiatan belajar selama sekitar 5 sampai 10 menit?',
        options: [
          'Anak belum mampu fokus selama 5 sampai 10 menit meskipun sudah dibantu. Anak sering pergi dari tempat duduk, beralih ke kegiatan lain, menolak melanjutkan, atau tantrum sebelum waktunya',
          'Anak baru dapat fokus selama 5 sampai 10 menit bila dibantu secara fisik terus-menerus, misalnya didudukkan kembali setiap kali beranjak, tangannya dituntun untuk melanjutkan, atau dipangku selama kegiatan',
          'Anak dapat fokus selama 5 sampai 10 menit dengan bantuan ringan, misalnya dipanggil namanya, diingatkan "ayo lanjut", ditunjuk ke tugasnya, diberi pujian atau hadiah kecil, ditunjukkan timer, atau diberi jeda singkat',
          'Anak tetap fokus pada satu kegiatan belajar selama 5 sampai 10 menit tanpa dipanggil, diingatkan, dituntun, atau diberi bantuan lain',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak untuk kembali mengerjakan tugas setelah diingatkan?',
        options: [
          'Anak belum kembali mengerjakan tugas meskipun sudah diingatkan dan dibantu. Anak tetap melakukan kegiatan lain, menolak, pergi menjauh, atau tantrum',
          'Anak baru kembali mengerjakan tugas bila dibantu secara fisik, misalnya dituntun kembali ke tempat duduk dan tangannya dipegang untuk melanjutkan tugas',
          'Anak kembali mengerjakan tugas setelah diberi bantuan ringan, misalnya diingatkan berulang kali, orang tua menunjuk tugasnya, alat diletakkan kembali di tangannya, diberi hitung mundur, atau dijanjikan hadiah kecil',
          'Anak langsung kembali mengerjakan tugas setelah diingatkan satu kali, tanpa perlu diulang, dituntun, atau diberi bantuan lain',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam menyelesaikan seluruh bagian tugas yang diberikan?',
        options: [
          'Anak belum menyelesaikan tugas meskipun sudah dibantu. Anak berhenti di tengah jalan, meninggalkan tugas, menolak melanjutkan, merusak hasil kerjanya, atau tantrum',
          'Anak baru dapat menyelesaikan tugas bila dibantu secara fisik di sebagian besar bagian, misalnya tangannya dituntun untuk mengerjakan bagian yang tersisa, atau orang tua ikut mengerjakan sebagian tugasnya',
          'Anak menyelesaikan tugas dengan bantuan ringan, misalnya diingatkan "sedikit lagi", ditunjukkan bagian yang belum selesai, tugas dipecah menjadi bagian kecil, diberi pujian atau hadiah kecil, atau ditunjukkan kartu "kerja dulu, lalu main"',
          'Anak menyelesaikan seluruh bagian tugas sampai tuntas tanpa diingatkan, dituntun, atau diberi bantuan lain',
        ],
      },
    ],
  },
  {
    category: 'Persepsi Sensorik dan Kemampuan Motorik',
    items: [
      {
        question: 'Bagaimana kemampuan anak dalam tetap tenang saat mendengar suara sehari-hari, misalnya suara blender?',
        options: [
          'Anak belum mampu tetap tenang meskipun sudah dibantu. Anak panik, menjerit, menangis keras, tantrum, berlari menjauh, atau menyakiti diri saat mendengar suara tersebut',
          'Anak baru dapat tenang bila ditenangkan secara langsung dan intensif, misalnya dipeluk erat, digendong menjauh dari sumber suara, atau ditemani terus sampai suara berhenti',
          'Anak tetap tenang dengan bantuan ringan, misalnya diberi tahu sebelum suara muncul ("Ibu mau nyalakan blender ya"), dipakaikan penutup telinga, diberi jarak dari sumber suara, atau diberi benda kesayangan untuk dipegang',
          'Anak tetap tenang saat mendengar suara sehari-hari tanpa perlu ditenangkan, diberi tahu sebelumnya, atau dibantu dengan cara lain. Kaget sebentar masih wajar',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam menyelesaikan tugas meskipun ada suara di sekitarnya?',
        options: [
          'Anak belum menyelesaikan tugas saat ada suara di sekitarnya meskipun sudah dibantu. Anak berhenti mengerjakan, terus mencari sumber suara, pergi menjauh, gelisah, atau tantrum',
          'Anak baru dapat menyelesaikan tugas bila dibantu secara fisik, misalnya tangannya dituntun untuk melanjutkan setiap kali terganggu suara, atau anak harus dipindahkan ke ruangan yang sepi sambil terus didampingi',
          'Anak menyelesaikan tugas dengan bantuan ringan, misalnya diingatkan "ayo lanjut", dipakaikan penutup telinga, posisi duduknya dijauhkan dari sumber suara, suara dikecilkan, atau ditunjukkan bagian tugas yang belum selesai',
          'Anak menyelesaikan tugas sampai tuntas meskipun ada suara di sekitarnya, tanpa diingatkan, dipindahkan, atau dibantu dengan cara lain',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam melanjutkan aktivitas di tempat yang bising, misalnya keadaan kelas yang sedang ramai?',
        options: [
          'Anak belum dapat melanjutkan aktivitas di tempat bising meskipun sudah dibantu, termasuk setelah dipindahkan. Anak panik, menangis keras, tantrum, berlari keluar, menyakiti diri, atau minta pulang terus-menerus',
          'Anak baru dapat melanjutkan aktivitas bila dipindahkan ke tempat yang lebih tenang, misalnya ke sudut ruangan, ke luar sebentar, atau ke dalam mobil, atau harus terus dipeluk atau digendong selama berada di tempat itu',
          'Anak tetap di tempat dan melanjutkan aktivitas dengan bantuan ringan, misalnya dipakaikan penutup telinga, diberi tahu sebelumnya bahwa tempatnya ramai, diberi benda kesayangan, diingatkan atau diajak bicara, atau didampingi dari dekat',
          'Anak tetap di tempat dan melanjutkan aktivitasnya di tempat bising tanpa perlu dipindahkan, ditenangkan, atau dibantu dengan cara lain',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam tetap berada di tempat yang terang?',
        options: [
          'Anak belum mampu tetap berada di tempat terang meskipun sudah dibantu. Anak terus menutup mata, menangis, tantrum, menolak keluar ruangan, atau berlari mencari tempat gelap',
          'Anak baru dapat bertahan bila dibantu secara langsung dan terus-menerus, misalnya digendong sambil wajahnya dilindungi, dipeluk sepanjang waktu, atau harus dipindahkan ke bagian yang teduh dari cahaya',
          'Anak tetap berada di tempat terang dengan bantuan ringan, misalnya dipakaikan topi atau kacamata hitam, dipayungi, diberi tahu sebelumnya bahwa tempatnya terang, atau didampingi dari dekat',
          'Anak tetap berada di tempat terang tanpa dipakaikan pelindung, ditenangkan, atau dibantu dengan cara lain. Menyipitkan mata sebentar masih wajar',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam menyelesaikan satu tugas di ruangan yang ramai hiasan?',
        options: [
          'Anak belum menyelesaikan tugas di ruangan yang ramai hiasan meskipun sudah dibantu. Anak berhenti mengerjakan, terus melihat-lihat atau menyentuh hiasan di dinding, berkeliling ruangan, gelisah, atau tantrum',
          'Anak baru dapat menyelesaikan tugas bila dibantu secara fisik, misalnya tangannya dituntun untuk melanjutkan setiap kali teralihkan, atau anak harus dipindahkan ke ruangan yang polos sambil terus didampingi',
          'Anak menyelesaikan tugas dengan bantuan ringan, misalnya diingatkan "ayo lanjut", posisi duduknya dihadapkan ke dinding yang polos, diberi pembatas atau sekat di meja, benda yang menarik perhatian disingkirkan, atau ditunjukkan bagian tugas yang belum selesai',
          'Anak menyelesaikan tugas sampai tuntas di ruangan yang ramai hiasan, tanpa diingatkan, dipindahkan, atau dibantu dengan cara lain',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam menyentuh plastisin yang lembut dan tidak lengket saat bermain?',
        options: [
          'Anak belum mau menyentuh plastisin meskipun sudah dibantu. Anak menarik tangannya, menjauh, menangis, tantrum, tampak sangat jijik, atau terus mengelap tangan setelah tersentuh',
          'Anak baru menyentuh plastisin bila tangannya dipegang dan diarahkan langsung oleh orang tua untuk memegang plastisin',
          'Anak menyentuh plastisin dengan bantuan ringan, misalnya diberi contoh, plastisin disodorkan ke dekat tangannya, diajak menyentuh dengan alat atau cetakan lebih dulu, diajak menyentuh dengan satu jari dulu, ditemani bermain, atau disediakan lap di dekatnya',
          'Anak menyentuh dan memainkan plastisin dengan tangannya atas inisiatif sendiri, misalnya meremas, menggulung, atau memipihkan, tanpa diberi contoh, dibujuk, atau dibantu',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam memakai baju sehari-hari tanpa merasa terganggu, misalnya oleh label baju?',
        options: [
          'Anak belum dapat memakai baju dengan nyaman meskipun sudah dibantu. Anak menolak memakai baju, terus melepasnya, terus menggaruk atau menarik-narik baju, menangis, atau tantrum',
          'Anak baru dapat memakai baju bila dilakukan banyak penyesuaian, misalnya hanya mau memakai satu atau dua baju tertentu, bajunya harus dibalik agar jahitan di luar, harus berbahan khusus, atau harus terus dibujuk dan ditenangkan',
          'Anak memakai baju dengan nyaman setelah diberi bantuan ringan, misalnya label bajunya digunting, dipilihkan baju berbahan lembut, diberi tahu sebelumnya, atau diberi pilihan baju yang ingin dipakai',
          'Anak memakai baju sehari-hari dengan nyaman, termasuk baju yang masih ada label, tanpa perlu disesuaikan atau dibujuk',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam membuka mulut saat giginya disikat dengan sikat gigi yang lembut?',
        options: [
          'Anak belum mau membuka mulut meskipun sudah dibantu. Anak menutup mulut rapat, memalingkan wajah, menggigit sikat gigi, mendorong tangan orang tua, menangis, tantrum, atau sampai tersedak dan muntah',
          'Anak baru dapat disikat giginya bila dibantu secara fisik, misalnya kepala atau tubuhnya dipegangi, dibaringkan di pangkuan, atau dagu dan mulutnya dibuka perlahan oleh orang tua',
          'Anak membuka mulut dengan bantuan ringan, misalnya diberi contoh ("aaa"), diberi tahu sebelumnya, diiringi hitungan atau lagu, diizinkan memegang sikat gigi lebih dulu, menyikat sambil melihat cermin, atau dipakaikan pasta gigi yang rasanya tidak tajam',
          'Anak membuka mulut sendiri dan membiarkan giginya disikat sampai selesai tanpa dipegangi, dibujuk, atau dibantu dengan cara apapun',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam membuat coretan dengan alat tulis?',
        options: [
          'Anak belum membuat coretan meskipun sudah dibantu. Anak tidak mau memegang alat tulis, melemparnya, memasukkannya ke mulut, atau hanya mengetuk-ngetukkannya tanpa meninggalkan bekas di kertas',
          'Anak baru membuat coretan bila tangannya dipegang dan digerakkan langsung oleh orang tua di atas kertas',
          'Anak membuat coretan dengan bantuan ringan, misalnya diberi contoh mencoret, alat tulis diletakkan di tangannya, kertasnya ditahan atau ditempel ke meja, diajak "ayo coret", atau posisi tangannya dibetulkan sekali di awal',
          'Anak mengambil alat tulis, memegangnya, lalu membuat coretan di kertas atas inisiatif sendiri, tanpa diberi contoh, dituntun, atau dibantu',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam mewarnai selama sekitar 5 menit?',
        options: [
          'Anak belum mampu mewarnai selama 5 menit meskipun sudah dibantu. Anak hanya mewarnai sebentar lalu berhenti, menolak, pergi, melempar krayon, atau tantrum',
          'Anak baru dapat mewarnai selama 5 menit bila tangannya dipegang dan digerakkan oleh orang tua di sebagian besar waktu',
          'Anak mewarnai selama 5 menit dengan bantuan ringan, misalnya diberi contoh, diingatkan "ayo warnai lagi", ditunjuk bagian yang belum diwarnai, kertasnya ditahan, atau diberi pujian berkala',
          'Anak mewarnai terus selama 5 menit tanpa dituntun, diingatkan, atau dibantu dengan cara lain',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam menggunting kertas mengikuti garis sederhana?',
        options: [
          'Anak belum mampu menggunting mengikuti garis meskipun sudah dibantu. Anak belum bisa membuka-menutup gunting, hanya merobek kertas dengan tangan, menggunting sembarangan jauh dari garis, atau menolak memegang gunting',
          'Anak baru dapat menggunting mengikuti garis bila tangannya dipegang dan digerakkan langsung oleh orang tua untuk membuka-menutup gunting dan mengarahkannya sepanjang garis',
          'Anak menggunting mengikuti garis dengan bantuan ringan, misalnya diberi contoh, posisi jarinya di gunting dibetulkan, kertasnya dipegangi atau diputar oleh orang tua, diingatkan "ikuti garisnya"',
          'Anak memegang gunting dan kertas sendiri, lalu menggunting mengikuti garis sampai ujung tanpa dituntun, diingatkan, atau dibantu. Sedikit keluar garis masih wajar',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam berjalan 20 langkah tanpa terjatuh?',
        options: [
          'Anak belum mampu berjalan 20 langkah tanpa terjatuh meskipun sudah dibantu. Anak terjatuh, menolak berjalan, minta digendong, atau duduk di tengah jalan',
          'Anak baru dapat berjalan 20 langkah tanpa terjatuh bila dibantu secara fisik penuh, misalnya dipegang kedua tangannya, badannya ditopang, atau memakai alat bantu jalan',
          'Anak berjalan 20 langkah tanpa terjatuh dengan bantuan ringan, misalnya dipegang satu tangan atau satu jari, berpegangan pada dinding atau perabot, atau diberi contoh dan diajak "ayo jalan ke sini"',
          'Anak berjalan sendiri 20 langkah tanpa terjatuh, tanpa dipegang, berpegangan, atau dibantu dengan cara lain. Sedikit goyah atau tersandung tetapi tidak jatuh masih wajar',
        ],
      },
      {
        question: 'Bagaimana kemampuan anak dalam mengikuti permainan sederhana, misal melempar bola, sesuai arahan?',
        options: [
          'Anak belum mengikuti permainan meskipun sudah dibantu. Anak tidak melakukan gerakan yang diminta, bermain dengan caranya sendiri, pergi menjauh, menolak, atau tantrum',
          'Anak baru dapat mengikuti permainan bila tubuhnya dibantu secara fisik, misalnya tangannya dipegang untuk melempar bola',
          'Anak mengikuti permainan dengan bantuan ringan, misalnya diberi contoh gerakan lebih dulu, arahan diulang, gerakan dipecah menjadi langkah kecil, diberi isyarat tangan, atau didampingi dari dekat',
          'Anak langsung mengikuti permainan sesuai arahan lisan yang diberikan satu kali, tanpa diberi contoh, dituntun, atau dibantu',
        ],
      },
    ],
  },
]
