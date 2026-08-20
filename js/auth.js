/* =========================================
   PASSWORD VISIBILITY
========================================= */

function togglePassword() {

    const password =
        document.getElementById("password");

    const icon =
        document.getElementById("passwordIcon");


    if (password.type === "password") {

        password.type = "text";

        icon.classList.remove("bi-eye");

        icon.classList.add("bi-eye-slash");

    } else {

        password.type = "password";

        icon.classList.remove("bi-eye-slash");

        icon.classList.add("bi-eye");

    }

}


/* =========================================
   LOGIN FORM
========================================= */

const loginForm =
    document.getElementById("loginForm");


if (loginForm) {

    loginForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            const email =
                document.getElementById("email").value.trim();

            const password =
                document.getElementById("password").value.trim();


            if (!email || !password) {

                alert(
                    "Please enter email and password."
                );

                return;

            }


            /*
             * Front-end demo only.
             *
             * For actual login authentication,
             * connect this form to PHP/MySQL
             * or another backend.
             */

            alert(
                "Login successful! Welcome to the B.Tech Quiz Portal."
            );

        }
    );

}