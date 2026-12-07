const splash = document.querySelector(".splash");
document.addEventListener("DOMContentLoaded", (e) => {
  setTimeout(() => {
    if (splash) splash.classList.add("display-none");
  }, 1000);
});

const faqItem = document.querySelectorAll(".faqitem");

faqItem.forEach((item) => {
  const question = item.querySelector(".faqquestion");
  const answer = item.nextElementSibling;
  const icon = item.querySelector("i");

  item.addEventListener("click", () => {
    faqItem.forEach((otherItem) => {
      if (otherItem !== item) {
        const otherAnswer = otherItem.nextElementSibling;
        const otherIcon = otherItem.querySelector("i");

        otherAnswer.classList.remove("active");
        otherIcon.classList.remove("active");
        otherAnswer.style.maxHeight = "0";
      }
    });

    answer.classList.toggle("active");
    icon.classList.toggle("active");

    if (answer.classList.contains("active")) {
      answer.style.maxHeight = answer.scrollHeight + "px";
    } else {
      answer.style.maxHeight = "0";
    }
  });
});

const icons = document.querySelectorAll(".opicon");
const title = document.querySelector(".title");
const paragraph = document.querySelector(".procedure-desc h4");
const image = document.getElementById("procedure-image");

const contentData = {
  description: {
    title: "Discovery",
    paragraph:
      "We review your current tools, processes, data and pain points with the people who use them every day.<br><br>The outcome is a documented set of requirements, priorities and success measures that the rest of the engagement is built on.",
    imageSrc: "assets/images/operations/1.gif",
  },
  palette: {
    title: "Solution design",
    paragraph:
      "We select or confirm the platform, then design the target configuration: data model, roles and permissions, workflows, approvals and integrations.<br><br>You review and sign off the design before any build work begins.",
    imageSrc: "assets/images/operations/2.jpeg",
  },
  code: {
    title: "Configuration",
    paragraph:
      "We configure the platform, build integrations and automations, and migrate data from legacy systems in iterative cycles.<br><br>Each cycle ends with a walkthrough so your team can give feedback early.",
    imageSrc: "assets/images/operations/3.jpeg",
  },
  bug_report: {
    title: "Testing",
    paragraph:
      "We test configurations, integrations and migrated data against the agreed requirements, then run user acceptance testing with your team.<br><br>Issues are tracked and resolved before go-live is approved.",
    imageSrc: "assets/images/operations/4.jpeg",
  },
  deployed_code: {
    title: "Go-live",
    paragraph:
      "We plan the cutover, train users and administrators, and provide close support during the first weeks of live use.<br><br>Documentation and admin guides are handed over so your team can run the platform with confidence.",
    imageSrc: "assets/images/operations/5.gif",
  },
  fact_check: {
    title: "Optimization",
    paragraph:
      "After go-live we monitor adoption and performance, manage vendor releases and upgrades, and review licence usage.<br><br>We recommend improvements as your processes and requirements change.",
    imageSrc: "assets/images/operations/6.gif",
  },
};

function updateContentAndStyle(icon) {
  const iconName = icon.textContent.trim();
  const content = contentData[iconName];

  if (content) {
    // Update content
    title.textContent = content.title;
    paragraph.innerHTML = content.paragraph;
    image.src = content.imageSrc;

    // Remove 'active' class from all icons
    icons.forEach((icon) => {
      icon.classList.remove("active");
    });

    // Add 'active' class to the clicked icon
    icon.classList.add("active");
  }
}

const themeButton = document.querySelector(".navchild-icon");
const linkElement = document.querySelector('link[rel="stylesheet"]');
const darkThemeURL = "dark.css";
const lightThemeURL = "style.css";

function toggleTheme() {
  if (linkElement.getAttribute("href") === darkThemeURL) {
    linkElement.setAttribute("href", lightThemeURL);
  } else {
    linkElement.setAttribute("href", darkThemeURL);
  }
}

themeButton.addEventListener("click", toggleTheme);

if (icons.length) {
  icons[0].classList.add("active");
  updateContentAndStyle(icons[0]);
}

icons.forEach((icon) => {
  icon.addEventListener("click", () => {
    updateContentAndStyle(icon);
  });
});
