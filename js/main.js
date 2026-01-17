const signupForm = document.getElementById('signupForm');
        const alertMessage = document.getElementById('alertMessage');

        // Get users from localStorage
        function getUsers() {
            const users = localStorage.getItem('users');
            return users ? JSON.parse(users) : [];
        }

        // Save users to localStorage
        function saveUsers(users) {
            localStorage.setItem('users', JSON.stringify(users));
        }

        // Show alert message
        function showAlert(message, type) {
            alertMessage.innerHTML = `<div class="alert alert-${type}">${message}</div>`;
            setTimeout(() => {
                alertMessage.innerHTML = '';
            }, 3000);
        }

        // Validate email
        function isValidEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        }

        // Check if email exists
        function emailExists(email) {
            const users = getUsers();
            return users.some(user => user.email.toLowerCase() === email.toLowerCase());
        }

        // Handle signup
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('signupName').value.trim();
            const email = document.getElementById('signupEmail').value.trim();
            const password = document.getElementById('signupPassword').value.trim();

            // Validation
            if (!name || !email || !password) {
                showAlert('All inputs are required', 'danger');
                return;
            }

            if (name.length < 3) {
                showAlert('Name must be at least 3 characters', 'danger');
                return;
            }

            if (!isValidEmail(email)) {
                showAlert('Invalid email format', 'danger');
                return;
            }

            if (password.length < 6) {
                showAlert('Password must be at least 6 characters', 'danger');
                return;
            }

            if (emailExists(email)) {
                showAlert('Email already exists', 'danger');
                return;
            }

            // Create new user
            const users = getUsers();
            const newUser = {
                name: name,
                email: email,
                password: password
            };

            users.push(newUser);
            saveUsers(users);

            showAlert('Success! Redirecting to login...', 'success');
            
            // Clear form
            signupForm.reset();

            // Redirect to login after 1.5 seconds
            setTimeout(() => {
                switchToLogin();
            }, 1500);
        });

        // Switch to login page
        function switchToLogin() {
            // في الحقيقة هنا المفروض نعمل redirect لصفحة تانية
            // بس عشان كله في artifact واحد، هنغير الـ content
            document.body.innerHTML = getLoginPage();
            initLoginPage();
        }

        function getLoginPage() {
            return `
                <div class="container">
                    <div class="login-box">
                        <h1>Smart Login System</h1>
                        
                        <div id="alertMessage"></div>

                        <form id="loginForm">
                            <div class="mb-3">
                                <label for="loginEmail" class="form-label">Enter your email</label>
                                <input type="email" class="form-control" id="loginEmail" placeholder="Enter your email">
                            </div>

                            <div class="mb-3">
                                <label for="loginPassword" class="form-label">Enter your password</label>
                                <input type="password" class="form-control" id="loginPassword" placeholder="Enter your password">
                            </div>

                            <button type="submit" class="btn-signup">Login</button>
                        </form>

                        <div class="text-center">
                            <p>Don't have an account? <a href="#" onclick="switchToSignup(); return false;">Sign Up</a></p>
                        </div>
                    </div>
                </div>
            `;
        }

        function initLoginPage() {
            const loginForm = document.getElementById('loginForm');
            const alertMessage = document.getElementById('alertMessage');

            function showAlert(message, type) {
                alertMessage.innerHTML = `<div class="alert alert-${type}">${message}</div>`;
                setTimeout(() => {
                    alertMessage.innerHTML = '';
                }, 3000);
            }

            loginForm.addEventListener('submit', function(e) {
                e.preventDefault();

                const email = document.getElementById('loginEmail').value.trim();
                const password = document.getElementById('loginPassword').value.trim();

                if (!email || !password) {
                    showAlert('All inputs are required', 'danger');
                    return;
                }

                const users = getUsers();
                const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

                if (!user) {
                    showAlert('Email not found', 'danger');
                    return;
                }

                if (user.password !== password) {
                    showAlert('Incorrect password', 'danger');
                    return;
                }

                // Login successful
                localStorage.setItem('loggedInUser', JSON.stringify(user));
                showAlert('Login successful! Redirecting...', 'success');

                setTimeout(() => {
                    switchToHome();
                }, 1500);
            });
        }

        function switchToSignup() {
            location.reload();
        }

        function switchToHome() {
            const user = JSON.parse(localStorage.getItem('loggedInUser'));
            
            document.body.innerHTML = `
                <div class="container">
                    <div class="login-box" style="text-align: center;">
                        <h1 style="font-size: 3rem; margin-bottom: 20px;">Welcome ${user.name}</h1>
                        <button onclick="logout()" class="btn-signup" style="max-width: 200px; margin: 0 auto;">Logout</button>
                    </div>
                </div>
            `;

            window.logout = function() {
                localStorage.removeItem('loggedInUser');
                location.reload();
            };
        }

        // Check if user is already logged in
        window.onload = function() {
            const loggedInUser = localStorage.getItem('loggedInUser');
            if (loggedInUser) {
                switchToHome();
            }
        };