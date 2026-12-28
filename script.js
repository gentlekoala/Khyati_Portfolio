
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    font-family: Arial, sans-serif;
    background: #f5f5fa;
    color: #25283b;
}

header {
    background: #25283b;
    color: white;
    padding: 18px 7%;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

header h2 {
    margin: 0;
    font-size: 21px;
}

header span {
    font-size: 13px;
    color: #d6d7e5;
}

#loginPage {
    min-height: 85vh;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 25px;
}

.login-box {
    width: 100%;
    max-width: 380px;
    background: white;
    padding: 30px;
    border-radius: 12px;
    box-shadow: 0 3px 15px #0000000c;
}

.login-box h1 {
    margin-bottom: 8px;
    color: #25283b;
}

.login-box p {
    font-size: 14px;
    color: #777;
}

input, textarea, select {
    width: 100%;
    padding: 12px;
    margin: 8px 0;
    border: 1px solid #ddd;
    border-radius: 6px;
    font-family: Arial, sans-serif;
    font-size: 14px;
    background: white;
}

input:focus, textarea:focus, select:focus {
    outline: none;
    border-color: #7775c9;
}

button {
    background: #7775c9;
    color: white;
    border: none;
    padding: 12px 18px;
    border-radius: 6px;
    cursor: pointer;
    font-size: 14px;
}

button:hover {
    background: #625fb0;
}

.login-box button {
    width: 100%;
    margin-top: 10px;
}

.small-text {
    font-size: 11px !important;
    line-height: 1.5;
}

.hidden {
    display: none !important;
}

#dashboard {
    max-width: 1100px;
    margin: 35px auto;
    padding: 0 25px;
}

.welcome {
    background: #e6e5f6;
    padding: 25px;
    border-radius: 10px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.welcome h1 {
    margin: 0;
    font-size: 28px;
}

.welcome p {
    color: #666;
    margin-bottom: 0;
}

.logout {
    background: #25283b;
}

.stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 18px;
    margin: 25px 0 40px;
}

.card {
    background: white;
    padding: 22px;
    border-radius: 10px;
    box-shadow: 0 2px 10px #00000008;
}

.stats .card h3 {
    margin-top: 0;
    color: #625fb0;
}

.stats .card p {
    color: #777;
    font-size: 13px;
}

.section {
    margin: 40px 0;
}

.section h2 {
    border-bottom: 2px solid #d8d7ed;
    padding-bottom: 10px;
    margin-bottom: 20px;
}

.profile-layout {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
}

.form-card label {
    display: block;
    font-size: 13px;
    font-weight: bold;
    margin-top: 12px;
}

.form-card button {
    margin-top: 15px;
}

.profile-preview {
    text-align: center;
    padding: 35px 25px;
}

.profile-avatar {
    width: 85px;
    height: 85px;
    margin: 0 auto 15px;
    border-radius: 50%;
    background: #e6e5f6;
    color: #625fb0;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 35px;
    font-weight: bold;
}

.profile-preview h2 {
    border: none;
    padding: 0;
}

.profile-preview p {
    font-size: 14px;
    line-height: 1.6;
    color: #666;
}

.friends-layout {
    display: grid;
    grid-template-columns: 1fr 1.5fr;
    gap: 20px;
}

.friends-list {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 15px;
    margin-top: 15px;
}

.friend-card {
    background: white;
    border-radius: 10px;
    padding: 20px;
    box-shadow: 0 2px 10px #00000008;
}

.friend-card h3 {
    margin-top: 0;
    color: #625fb0;
}

.friend-card p {
    font-size: 13px;
    color: #666;
    line-height: 1.5;
}

.friend-card button {
    background: #eeeef8;
    color: #625fb0;
    font-size: 12px;
    padding: 8px 12px;
}

#emptyMessage {
    color: #777;
    font-size: 14px;
}

footer {
    text-align: center;
    padding: 20px;
    color: #777;
    font-size: 13px;
    border-top: 1px solid #e5e5e5;
}

/* Mobile Responsive */

@media (max-width: 700px) {

    header {
        padding: 18px 5%;
    }

    header h2 {
        font-size: 17px;
    }

    header span {
        font-size: 11px;
    }

    .stats {
        grid-template-columns: 1fr;
    }

    .profile-layout,
    .friends-layout {
        grid-template-columns: 1fr;
    }

    .friends-list {
        grid-template-columns: 1fr;
    }

    .welcome {
        align-items: flex-start;
        gap: 15px;
    }

    .welcome h1 {
        font-size: 23px;
    }

}
