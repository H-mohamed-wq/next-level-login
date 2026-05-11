class App {
  constructor() {
    this.loginBtn = document.getElementById("loginBtn");

    this.init();
  }

  init() {
    if (this.loginBtn) {
      this.loginBtn.addEventListener(
        "click",
        () => this.handleLogin()
      );
    }
  }

  handleLogin() {
    const email = document.getElementById("email").value;

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      alert("Please enter a valid email");
    } else {
      window.location.href = "path.html";
    }
  }

  savePath(pathType) {
    localStorage.setItem(
      "path",
      pathType
    );

    window.location.href =
      "fields.html";
  }

  goUniversity() {
    this.savePath("university");
  }

  goJobs() {
    this.savePath("jobs");
  }

  goNextPage() {
    const path =
      localStorage.getItem("path");

    if (path === "jobs") {
      window.location.href =
        "jobs.html";
    } else {
      window.location.href =
        "roadmap.html";
    }
  }
}

const app = new App();

function goUniversity() {
  app.goUniversity();
}

function goJobs() {
  app.goJobs();
}

function goNextPage() {
  app.goNextPage();
}
