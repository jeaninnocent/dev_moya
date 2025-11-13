var equipe1 = document.getElementById("equipe1");
        var equipe2 = document.getElementById("equipe2");
        var resultat1 = document.getElementById("scoreBarça");
        var resultat2 = document.getElementById("scoreReal");

        function vainqueur(equipe1, equipe2) {
            let score1 = parseInt(resultat1.innerText);
            let score2 = parseInt(resultat2.innerText);
            let resultat = document.getElementById("resultat");

            if (score1 > score2) {
                resultat.innerText = "Victoire du Barça ! 🔵🔴";
            } else if (score1 < score2) {
                resultat.innerText = "Victoire du Real Madrid ! ⚪👑";
            } else {
                resultat.innerText = "Match nul 🤝";
            }
        }

        function incrementation(id) {
            let el = document.getElementById(id);
            let score = parseInt(el.innerText);
            el.innerText = score + 1;
        }

        function reset() {
            resultat1.innerText = "0";
            resultat2.innerText = "0";
            document.getElementById("resultat").innerText = "";
        }