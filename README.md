# 🚀 AWS Day 7 - Todo App CI/CD Project

A modern Todo Application built with **Node.js** and **Express.js**, deployed automatically using an end-to-end AWS CI/CD pipeline.

## 📌 Architecture

<img width="1693" height="929" alt="architecture" src="https://github.com/user-attachments/assets/32529408-bd45-4649-8787-80ad8b520ff0" />


# 📁 Project Structure

```
aws-day7-todo-app/
│
├── public/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── index.html
│
├── scripts/
│   ├── install_dependencies.sh
│   └── start_app.sh
│
├── index.js
├── package.json
├── package-lock.json
├── buildspec.yml
├── appspec.yml
├── .gitignore
└── README.md
```

---

# ✨ Features

- Modern Responsive UI
- Add New Tasks
- Delete Tasks
- Mark Tasks as Completed
- Live Task Counter
- Responsive Design
- Express.js Backend
- AWS CI/CD Ready

---

# 🛠 Prerequisites

Make sure the following software is installed:

- Node.js (v18 or later)
- npm
- Git

Verify installation:

```bash
node -v
npm -v
git --version
```

---

# 📥 Clone the Repository

```bash
git clone https://github.com/<your-username>/aws-day7-todo-app.git

cd aws-day7-todo-app
```

Replace omdeshmukh304-create with your GitHub username.

---

# 📦 Install Dependencies

```bash
npm install
```

This command downloads all required Node.js packages.

---

# ▶️ Run the Application

```bash
npm start
```

If everything is configured correctly, you'll see:

```
Server is running on http://localhost:3000
```

---

# 🌐 Open in Browser

Visit:

```
http://localhost:3000
```

You should see the Todo Application running.

---

# ☁️ AWS CI/CD Configuration

This project includes configuration files for AWS deployment.

### AWS CodeBuild

```
buildspec.yml
```

Responsible for:

- Installing dependencies
- Creating build artifacts

---

### AWS CodeDeploy

```
appspec.yml
```

Responsible for:

- Copying files to EC2
- Running deployment scripts

Deployment scripts:

```
scripts/install_dependencies.sh
scripts/start_app.sh
```

---

# 🚀 Deployment Workflow

Whenever you push new code:

```bash
git add .

git commit -m "Update application"

git push origin main
```

AWS automatically performs the following steps:

1. Detects the new commit in GitHub.
2. Starts AWS CodePipeline.
3. Runs AWS CodeBuild.
4. Stores artifacts in Amazon S3.
5. Triggers AWS CodeDeploy.
6. Deploys the latest version to Amazon EC2.

No manual deployment is required.

---

# Documentation link
https://github.com/omdeshmukh304-create/aws-zero-to-hero/blob/main/README.md
---

# 🧰 Technologies Used

- Node.js
- Express.js
- HTML5
- CSS3
- JavaScript
- Git & GitHub
- AWS CodePipeline
- AWS CodeBuild
- AWS CodeDeploy
- Amazon S3
- Amazon EC2
- IAM
- CloudWatch Logs

---

- Building a CI/CD pipeline on AWS
- Automating deployments with CodePipeline
- Building applications using CodeBuild
- Deploying applications with CodeDeploy
- Managing artifacts with Amazon S3
- Configuring IAM Roles and Permissions
- Running applications on Amazon EC2

---

# 👨‍💻 Author

**Om Deshmukh**

If you found this project helpful, consider giving it a ⭐ on GitHub!
