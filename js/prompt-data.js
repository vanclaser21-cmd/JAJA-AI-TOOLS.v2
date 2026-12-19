
const promptCards = [
    {
        title: "Goyang maju mundur samping",
        prompt: "Kamera sama sekali tidak bergerak, tidak zoom, tidak geser one continuous shot without cut. wanita muda membuat gerakan pinggul dan paha secara konsisten dan cepat ke arah depan dan kebelakangnya secara bergantian sejak detik pertama: pinggulnya naik-turun cepat dan konstan, lalu tempo makin kencang dan makin dalam di pertengahan klip sampai akhir, tanpa pernah melambat. Posisi tubuhnya tidak berubah sama sekali, kedua tangan menekan di tempat yang sama dengan lengan tegang, kedua lutut tetap di titik yang sama, hanya torso bagian bawah yang bekerja. Perut mengencang dan mengempis cepat, paha bergetar menahan irama, payudara berguncang keras.epalanya mendongak, rolling eyes, mulut terbuka dengan napas pecah. Suara napas cepat dan keras."
    },
    {
        title: "Goyang maju mundur samping zoom ke medium close-up",
        prompt: "Kamera zoom dengan cepat ke medium close-up memperlihatkan ekpresi Wanita. wanita muda membuat gerakan pinggul dan paha secara konsisten dan cepat ke arah depan dan kebelakangnya secara bergantian sejak detik pertama: pinggulnya naik-turun cepat dan konstan, lalu tempo makin kencang dan makin dalam di pertengahan klip sampai akhir, tanpa pernah melambat. Posisi tubuhnya tidak berubah sama sekali, kedua tangan menekan di tempat yang sama dengan lengan tegang, kedua lutut tetap di titik yang sama, hanya torso bagian bawah yang bekerja. Perut mengencang dan mengempis cepat, paha bergetar menahan irama, payudara berguncang keras.epalanya mendongak, rolling eyes, mulut terbuka dengan napas pecah. Suara napas cepat dan keras."
    },
    {
        title: "Goyang maju mundur depan",
        prompt: "Kamera static, tanpa gerak kamera dan tanpa potongan, satu shot utuh dengan komposisi frontal. Wanita bergerak cepat sejak detik pertama: pinggulnya naik-turun cepat dan konstan, lalu tempo makin kencang dan makin dalam di pertengahan klip sampai akhir, tanpa pernah melambat. Posisi tubuhnya tidak berubah sama sekali, kedua tangan menekan di tempat yang sama dengan lengan tegang, kedua lutut tetap di titik yang sama, hanya torso bagian bawah yang bekerja. Perut mengencang dan mengempis cepat, paha bergetar menahan irama, payudara berguncang keras. Kepalanya mendongak ke langit-langit, mata terpejam, mulut terbuka dengan napas pecah, rambut panjang bergelombang terayun mengikuti irama. Suara napas cepat dan keras."
    },
    {
        title: "Goyang maju mundur depan zoom ke medium close-up",
        prompt: "Kamera zoom dengan cepat ke medium close-up memperlihatkan ekpresi Wanita. Wanita bergerak cepat sejak detik pertama: pinggulnya naik-turun cepat dan konstan, lalu tempo makin kencang dan makin dalam di pertengahan klip sampai akhir, tanpa pernah melambat. Posisi tubuhnya tidak berubah sama sekali, kedua tangan menekan di tempat yang sama dengan lengan tegang, kedua lutut tetap di titik yang sama, hanya torso bagian bawah yang bekerja. Perut mengencang dan mengempis cepat, paha bergetar menahan irama, payudara berguncang keras. Kepalanya mendongak ke langit-langit, mata terpejam, mulut terbuka dengan napas pecah, rambut panjang bergelombang terayun mengikuti irama. Suara napas cepat dan keras."
    },
    {
        title: "goyang naik turun",
        prompt: "Kamera sama sekali tidak bergerak, tidak zoom, tidak geser one continuous shot without cut. Wanita mengangkat pinggulnya lalu menurunkannya berulang kali dengan cepat dan keras, lututnya tetap menumpu. Torso menegak, dada naik turun, perut mengencang tiap dorongan, pirus kecil di pusarnya ikut bergerak. Kepalanya mendongak sedikit, mata setengah terpejam, bibir terbuka, rambut panjang bergelombang terayun lembut. Suara napas pelan makin Panjang."
    },
    {
        title: "goyang naik turun zoom ke medium close-up",
        prompt: "Kamera zoom dengan cepat ke medium close-up memperlihatkan ekpresi Wanita. Wanita mengangkat pinggulnya lalu menurunkannya berulang kali dengan cepat dan keras, lututnya tetap menumpu. Torso menegak, dada naik turun, perut mengencang tiap dorongan, pirus kecil di pusarnya ikut bergerak. Kepalanya mendongak sedikit, mata setengah terpejam, bibir terbuka, rambut panjang bergelombang terayun lembut. Suara napas pelan makin Panjang."
    },
    {
        title: "Goyang gesek gesek",
        prompt: "kamera static, one continuous shot without cut. wanita muda membuat gerakan mendorong dan menarik pinggul secara dengan cepat dan keras ke arah depan dan kebelakangnya secara bergantian sejak detik pertama. dia menggesekan pinggul dan pahanya secara konsisten. keringat tipis membasahi kulit, kepala mendongak, mata terpejam rapat, bibir terbuka gemetar, rambut panjang terurai menempel di pipi dan bahu. napas tersengal kacau."
    },
    {
        title: "Goyang gesek gesek zoom ke medium close-up",
        prompt: "Kamera zoom dengan cepat ke medium close-up memperlihatkan ekpresi Wanita. wanita muda membuat gerakan mendorong dan menarik pinggul secara dengan cepat dan keras ke arah depan dan kebelakangnya secara bergantian sejak detik pertama. dia menggesekan pinggul dan pahanya secara konsisten. keringat tipis membasahi kulit, kepala mendongak, mata terpejam rapat, bibir terbuka gemetar, rambut panjang terurai menempel di pipi dan bahu. napas tersengal kacau."
    },
    {
        title: "goyang ampe klimaks",
        prompt: "Kamera diam total, tanpa gerak kamera dan tanpa cut, satu shot utuh. Wanita bergerak cepat sejak detik pertama, pinggulnya naik-turun cepat dan konstan, lalu tempo makin kencang sampai puncak di tengah klip. Saat memuncak, tubuhnya tertahan dalam getaran panjang: paha bergetar hebat lalu menjalar ke perut, punggung melengkung dalam, bahu terangkat, jari mencengkeram dan lengan bergetar menahan beban, kedua lutut tetap di tempat yang sama meski pangkalnya mengejang berirama. Payudara berguncang kencang, keringat tipis membasahi kulit, kepala mendongak, mata terpejam rapat, bibir terbuka gemetar, rambut panjang terurai menempel di pipi dan bahu. Setelah getaran mereda, dada naik-turun cepat dan ia mulai bergerak pelan kembali. Suara napas pecah lalu terengah hebat."
    },
    {
        title: "goyang ampe klimaks zoom ke medium close-up",
        prompt: "Kamera zoom dengan cepat ke medium close-up memperlihatkan ekpresi wanita. Wanita bergerak cepat sejak detik pertama, pinggulnya naik-turun cepat dan konstan, lalu tempo makin kencang sampai puncak di tengah klip. Saat memuncak, tubuhnya tertahan dalam getaran panjang: paha bergetar hebat lalu menjalar ke perut, punggung melengkung dalam, bahu terangkat, jari mencengkeram dan lengan bergetar menahan beban, kedua lutut tetap di tempat yang sama meski pangkalnya mengejang berirama. Payudara berguncang kencang, keringat tipis membasahi kulit, kepala mendongak, mata terpejam rapat, bibir terbuka gemetar, rambut panjang terurai menempel di pipi dan bahu. Setelah getaran mereda, dada naik-turun cepat dan ia mulai bergerak pelan kembali. Suara napas pecah lalu terengah hebat."
    },
    {
        title: "POV dari Bawah",
        prompt: "Kamera sama sekali tidak bergerak, frame tetap persis seperti gambar pertama sepanjang klip , one continuous shot without cut. Wanita terdorong maju-mundur dengan cepat dan keras, torso bergoyang ke depan lalu tertarik kembali berulang dengan ritme konstan dan penuh tenaga. kedua tangannya mencengkeram kain hingga mengerut. Rambut panjang di kepalanya berayun mengikuti gerak tubuh yang terdorong dan tertarik. Wajahnya menunduk, mata setengah terpejam, bibir terbuka dengan napas memburu. Suara napas terengah, gesekan kain satin dan seprai, derit ranjang berirama cepat."
    },
    {
        title: "POV dari atas",
        prompt: "Kamera diam total, tanpa gerak kamera, one continuous shot without cut. Wanita didorong cepat dan keras sejak detik pertama, hentakan pendek dan rapat tanpa jeda. Tiap dorongan mengeser tubuhnya bergeser ke arah atas frame, posisi tubuh tidak berubah sama sekali. Ia berusaha menahan suara mulutnya sedikit terbuka, mata melihat keatas dan membuat tatapan kosong, alis berkerut. Di tengah klip mulutnya terbuka, suara tertahan lolos keluar lalu makin keras sampai akhir klip sementara hentakan berlanjut dengat cepat. Suara hentakan cepat, suara tertahan yang akhirnya lolos, napas terengah."
    },
    {
        title: "POV dari atas zoom ke ekpresi",
        prompt: "Kamera diam total, tanpa gerak kamera, one continuous shot without cut. tubuh Wanita bergerak dengan cepat dan keras sejak detik pertama ke atas dan ke bawah frame, tempo makin cepat dan makin dalam di pertengahan klip sampai akhir, tanpa pernah melambat. Dorongan mendorong tubuhnya ke atas dan ke bawah frame, posisi tidak berubah sama sekali tetap berbaring dan tidak terangkat sama sekali. mata menatap dengan tatapan menantang, mulut terbuka, napas tersengal. Suara hentakan cepat dan keras, seprai bergesek, ranjang berderit, napas pecah."
    },
    {
        title: "dogdog samping",
        prompt: "Kamera diam total, tanpa gerak kamera, one continuous shot without cut. Wanita didorong cepat dan keras sejak detik pertama, hentakan pendek dan rapat tanpa jeda sampai akhir klip dan konstan. Tiap dorongan mebuat tubuhnya bergoncang dengan sangat cepat dorongan mengeser tubuhnya ke arah kanan frame. posisi tubuh tidak berubah sama sekali. kedua tangan tetap menumpu, dan posisi badan tidak berubah. tubuhnya gemetar hebat tanpa henti, punggung melengkung, kepala mendangak ke atas, mulut terbuka, keringat menetes natural, rambutnya menjadi berantakan. Suara hentakan keras dan napas pecah berulang, dengung ruangan."
    },
    {
        title: "dogdog samping berdiri",
        prompt: "Kamera diam total, tanpa gerak kamera, one continuous shot without cut. Wanita didorong cepat dan keras sejak detik pertama, hentakan pendek dan rapat tanpa jeda sampai akhir klip dan konstan. Tiap dorongan mebuat tubuhnya bergoncang dengan sangat cepat dorongan mengeser tubuhnya ke arah kanan frame. posisi tangan, kaki dan tubuh tidak berubah sama sekali. tubuhnya gemetar hebat tanpa henti, punggung melengkung, kepala mendangak ke atas, mulut terbuka, keringat mengucur, rambutnya menjadi berantakan , dorongan tetap sekuat dan secepat sebelumnya sampai frame terakhir tanpa pelambatan. Suara hentakan keras dan napas pecah berulang, dengung ruangan."
    },
    {
        title: "dogdog samping zoom ke medium close-up",
        prompt: "Kamera zoom dengan cepat ke medium close-up memperlihatkan ekpresi Wanita. Wanita terdorong maju-mundur dengan cepat dan keras, torso terdorong ke depan lalu tertarik kembali berulang dengan ritme konstan dan penuh tenaga. kedua tangannya mencengkeram kain hingga mengerut. Rambut panjang di kepalanya berayun mengikuti gerak tubuh yang terdorong dan tertarik. Wajahnya menunduk, mata setengah terpejam, bibir terbuka dengan napas memburu. Suara napas terengah, gesekan kain satin dan seprai, derit ranjang berirama cepat."
    },
    {
        title: "dogdog belakang asoy",
        prompt: "Kamera diam total, tanpa gerak kamera, one continuous shot without cut. Wanita didorong cepat dan keras sejak detik pertama, hentakan pendek dan rapat tanpa jeda. Tiap dorongan mengeser tubuhnya bergeser ke arah atas frame, posisi tubuh tidak berubah sama sekali. Imenoleh ke belakang melewati bahu kanan, menatap lurus ke arah kamera dengan mata menyipit dan bibir terbuka, alis berkerut. Rambut  panjangnya terayun, Suara hentakan cepat dan keras, suara makin keras sampai akhir klip sementara hentakan berlanjut dengat cepat."
    },
    {
        title: "senam jari col",
        prompt: "Kamera diam total, tanpa gerak kamera, one continuous shot without cut. tangan kanan Wanita bergerak dengan cepat dan intens sejak detik pertama, menggerakan pergelangan tangan kanannya naik turun dengan pendek dan rapat tanpa jeda, mengocok sesuatu. tangan kanan tetap terulur di luar tepi bawah bingkai tidak terlihat sama sekali dan tetap berada di luar tepi bawah bingkai tidak terlihat sama sekali, tangan kanan yang mengocok tidak di angkat ataupun di perlihatkan di frame clip. Gerakan pergelangan tangan kanannya makin cepat dan makin dalam di pertengahan klip sampai akhir, tanpa pernah melambat. hanya tangan kanan yang bergerak, tangan kiri sesekali merapikan rambut, rambut terayun dengan natural. Kepalanya sesekali menunduk lalu mengangkat tajam, dengan tatapan menantang, kelopak menyipit, alis naik, napas cepat dan senyum miring di sudut bibir, dengan nafas yang berat."
    },
    {
        title: "senam jari duduk col",
        prompt: "Kamera diam total, tanpa gerak kamera, one continuous shot without cut. tangan kanan Wanita bergerak dengan cepat dan intens sejak detik pertama, menggerakan pergelangan tangan kanannya naik turun dengan pendek dan rapat tanpa jeda, mengocok sesuatu. tangan kanan tetap terulur di luar tepi bawah bingkai tidak terlihat sama sekali dan tetap berada di luar tepi bawah bingkai tidak terlihat sama sekali, tangan kanan yang mengocok tidak di angkat ataupun di perlihatkan di frame clip. Gerakan pergelangan tangan kanannya makin cepat dan makin dalam di pertengahan klip sampai akhir, tanpa pernah melambat. hanya tangan kanan yang bergerak, tangan kiri tetap bertumpu di posisinya dan tidak berubah, rambut terayun dengan natural. Kepalanya sesekali menunduk lalu mengangkat tajam, dengan tatapan menantang, kelopak menyipit, alis naik, napas cepat dan senyum miring di sudut bibir, dengan nafas yang berat."
    }
];
