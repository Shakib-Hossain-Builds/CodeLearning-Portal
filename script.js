
/* =====================================
   1. LESSON DATA
===================================== */

const lessons = {

    html: {
        title: "HTML",
        description: "Learn the structure of web pages.",

        chapters: [
            {
                title: "Introduction to HTML",
                content: `
                    <h3>What is HTML?</h3>
                    <p>
                        HTML stands for HyperText Markup Language.
                        It is used to create the structure of a web page.
                    </p>
                    <p>
                        HTML tells the browser what content to display,
                        such as headings, paragraphs, images and links.
                    </p>
                    <h3>Example</h3>
                    <pre>&lt;h1&gt;Hello World!&lt;/h1&gt;
&lt;p&gt;This is my first webpage.&lt;/p&gt;</pre>
                    <p>
                        The browser displays a heading and a paragraph
                        from this code.
                    </p>
                `
            },

            {
                title: "HTML Document Structure",
                content: `
                    <h3>Basic HTML Structure</h3>
                    <p>
                        Every HTML page follows a basic document structure.
                    </p>
                    <pre>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
    &lt;title&gt;My Website&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
    &lt;h1&gt;Hello World&lt;/h1&gt;
&lt;/body&gt;
&lt;/html&gt;</pre>
                    <h3>Important Elements</h3>
                    <ul>
                        <li>DOCTYPE declares the HTML version.</li>
                        <li>HTML is the root element.</li>
                        <li>Head contains page information.</li>
                        <li>Body contains visible content.</li>
                    </ul>
                `
            },

            {
                title: "HTML Headings and Paragraphs",
                content: `
                    <h3>Headings</h3>
                    <p>
                        HTML has six heading levels, from h1 to h6.
                    </p>
                    <pre>&lt;h1&gt;Main Heading&lt;/h1&gt;
&lt;h2&gt;Second Heading&lt;/h2&gt;
&lt;h3&gt;Third Heading&lt;/h3&gt;</pre>
                    <h3>Paragraph</h3>
                    <p>
                        The paragraph element is used to write normal text.
                    </p>
                    <pre>&lt;p&gt;This is a paragraph.&lt;/p&gt;</pre>
                `
            },

            {
                title: "HTML Links and Images",
                content: `
                    <h3>Creating Links</h3>
                    <p>
                        The anchor element creates a clickable link.
                    </p>
                    <pre>&lt;a href="https://example.com"&gt;
    Visit Website
&lt;/a&gt;</pre>
                    <h3>Adding Images</h3>
                    <p>
                        The img element displays an image on a web page.
                    </p>
                    <pre>&lt;img src="photo.jpg" alt="My Photo"&gt;</pre>
                    <p>
                        Always use alt text to describe an image.
                    </p>
                `
            },

            {
                title: "HTML Lists",
                content: `
                    <h3>Types of Lists</h3>
                    <p>
                        HTML provides two common types of lists.
                    </p>
                    <p><strong>1. Ordered List</strong></p>
                    <pre>&lt;ol&gt;
    &lt;li&gt;HTML&lt;/li&gt;
    &lt;li&gt;CSS&lt;/li&gt;
&lt;/ol&gt;</pre>
                    <p><strong>2. Unordered List</strong></p>
                    <pre>&lt;ul&gt;
    &lt;li&gt;HTML&lt;/li&gt;
    &lt;li&gt;CSS&lt;/li&gt;
&lt;/ul&gt;</pre>
                `
            }
        ]
    },


    css: {
        title: "CSS",
        description: "Learn how to style and design web pages.",

        chapters: [
            {
                title: "Introduction to CSS",
                content: `
                    <h3>What is CSS?</h3>
                    <p>
                        CSS stands for Cascading Style Sheets.
                        It controls the appearance of HTML elements.
                    </p>
                    <h3>CSS Example</h3>
                    <pre>h1 {
    color: green;
    font-size: 30px;
}</pre>
                    <p>
                        This code changes the heading color and size.
                    </p>
                `
            },

            {
                title: "CSS Selectors",
                content: `
                    <h3>What are Selectors?</h3>
                    <p>
                        Selectors help us choose which HTML elements
                        we want to style.
                    </p>
                    <pre>/* Element selector */
p {
    color: blue;
}

/* Class selector */
.title {
    color: green;
}

/* ID selector */
#header {
    background: lightgray;
}</pre>
                `
            },

            {
                title: "Colors and Backgrounds",
                content: `
                    <h3>CSS Colors</h3>
                    <p>
                        CSS allows us to use different colors for text,
                        backgrounds and borders.
                    </p>
                    <pre>h1 {
    color: green;
}

body {
    background-color: lightgray;
}

.box {
    background-color: white;
}</pre>
                    <p>
                        Colors can be written using names, HEX,
                        RGB and other formats.
                    </p>
                `
            },

            {
                title: "CSS Box Model",
                content: `
                    <h3>Understanding the Box Model</h3>
                    <p>
                        Every HTML element can be understood as a box.
                        The box model has four main parts.
                    </p>
                    <ul>
                        <li>Content: The actual content.</li>
                        <li>Padding: Space inside the border.</li>
                        <li>Border: The line around the element.</li>
                        <li>Margin: Space outside the border.</li>
                    </ul>
                    <pre>.box {
    margin: 20px;
    padding: 15px;
    border: 2px solid green;
}</pre>
                `
            },

            {
                title: "CSS Flexbox",
                content: `
                    <h3>What is Flexbox?</h3>
                    <p>
                        Flexbox is a layout system that helps arrange
                        elements in rows or columns.
                    </p>
                    <pre>.container {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 20px;
}</pre>
                    <p>
                        Flexbox is useful for navigation bars,
                        cards and page layouts.
                    </p>
                `
            }
        ]
    },


    javascript: {
        title: "JavaScript",
        description: "Learn programming basics and interactive web pages.",

        chapters: [
            {
                title: "Introduction to JavaScript",
                content: `
                    <h3>What is JavaScript?</h3>
                    <p>
                        JavaScript is a programming language used to
                        make web pages interactive.
                    </p>
                    <p>
                        It can respond to clicks, change page content
                        and perform calculations.
                    </p>
                    <pre>console.log("Hello World!");</pre>
                    <p>
                        This example prints a message in the browser console.
                    </p>
                `
            },

            {
                title: "Variables",
                content: `
                    <h3>What are Variables?</h3>
                    <p>
                        Variables are used to store information.
                    </p>
                    <pre>let name = "Shakib";
const age = 27;
var city = "Dhaka";</pre>
                    <h3>Three Common Keywords</h3>
                    <ul>
                        <li>let: A variable that can be reassigned.</li>
                        <li>const: A variable that cannot be reassigned.</li>
                        <li>var: The older way to declare variables.</li>
                    </ul>
                `
            },

            {
                title: "Data Types",
                content: `
                    <h3>JavaScript Data Types</h3>
                    <p>
                        Data types describe what kind of value
                        a variable contains.
                    </p>
                    <pre>let name = "Shakib";  // String
let age = 27;        // Number
let isStudent = true; // Boolean
let city;            // Undefined</pre>
                    <p>
                        Other types include null, object, bigint
                        and symbol.
                    </p>
                `
            },

            {
                title: "Operators",
                content: `
                    <h3>JavaScript Operators</h3>
                    <p>
                        Operators perform actions on values.
                    </p>
                    <pre>let a = 10;
let b = 5;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);</pre>
                    <h3>Comparison Operators</h3>
                    <pre>10 == "10"  // true
10 === "10" // false
10 > 5      // true</pre>
                `
            },

            {
                title: "If Else Conditions",
                content: `
                    <h3>Making Decisions</h3>
                    <p>
                        If and else allow a program to make decisions.
                    </p>
                    <pre>let age = 20;

if (age >= 18) {
    console.log("Adult");
} else {
    console.log("Not Adult");
}</pre>
                    <p>
                        The program checks the condition and executes
                        the matching block.
                    </p>
                `
            }
        ]
    }

};


/* =====================================
   2. VARIABLES
===================================== */

let currentSubject = null;
let currentChapter = 0;

const totalLessons = 15;

let completedLessons = [];

const progressStorageKey = "myLearningPortalProgress";


/* =====================================
   3. LOAD SAVED PROGRESS
===================================== */

function loadProgress() {

    try {
        const savedProgress = localStorage.getItem(progressStorageKey);

        if (savedProgress) {
            const parsedProgress = JSON.parse(savedProgress);

            if (Array.isArray(parsedProgress)) {
                completedLessons = parsedProgress.filter(id =>
                    typeof id === "string" &&
                    Object.keys(lessons).some(subject =>
                        lessons[subject].chapters.some((chapter, index) =>
                            id === subject + "-" + index
                        )
                    )
                );
            }
        }

    } catch (error) {
        completedLessons = [];
    }

}


/* =====================================
   4. SAVE PROGRESS
===================================== */

function saveProgress() {

    localStorage.setItem(
        progressStorageKey,
        JSON.stringify(completedLessons)
    );

}


/* =====================================
   5. CHECK LESSON COMPLETION
===================================== */

function isLessonCompleted(subject, chapterIndex) {

    const lessonId = subject + "-" + chapterIndex;

    return completedLessons.includes(lessonId);

}


/* =====================================
   6. OPEN SUBJECT
===================================== */

function openSubject(subject) {

    if (!lessons[subject]) {
        return;
    }

    currentSubject = subject;
    currentChapter = 0;

    updateSidebarSubject();

    showChapter(0);

    document.getElementById("searchChapter").value = "";

    document.getElementById("lessons").scrollIntoView({
        behavior: "smooth"
    });

}


/* =====================================
   7. UPDATE SIDEBAR SUBJECT
===================================== */

function updateSidebarSubject() {

    const subjectButtons = document.querySelectorAll(".subject-link");

    subjectButtons.forEach(button => {

        if (button.dataset.subject === currentSubject) {
            button.classList.add("active");
        } else {
            button.classList.remove("active");
        }

    });

}


/* =====================================
   8. SHOW CHAPTER LIST
===================================== */

function showChapterList() {

    const chapterList = document.getElementById("chapterList");
    const chapterCount = document.getElementById("chapterCount");

    chapterList.innerHTML = "";

    if (!currentSubject) {

        chapterList.innerHTML =
            '<p class="empty-message">Select a subject first.</p>';

        chapterCount.textContent = "Choose a subject first";

        return;
    }

    const chapters = lessons[currentSubject].chapters;

    chapterCount.textContent = chapters.length + " Chapters";

    const searchValue = document.getElementById("searchChapter")
        .value.toLowerCase().trim();

    let foundChapter = false;

    chapters.forEach((chapter, index) => {

        if (!chapter.title.toLowerCase().includes(searchValue)) {
            return;
        }

        foundChapter = true;

        const button = document.createElement("button");

        button.className = "chapter-item";

        if (index === currentChapter) {
            button.classList.add("active");
        }

        if (isLessonCompleted(currentSubject, index)) {
            button.classList.add("completed");
        }

        button.textContent = "Chapter " + (index + 1) + ": " + chapter.title;

        button.addEventListener("click", function () {
            showChapter(index);
        });

        chapterList.appendChild(button);

    });

    if (!foundChapter) {
        chapterList.innerHTML =
            '<p class="empty-message">No chapters found.</p>';
    }

}


/* =====================================
   9. SHOW CHAPTER CONTENT
===================================== */

function showChapter(index) {

    if (!currentSubject) {
        return;
    }

    const chapters = lessons[currentSubject].chapters;

    if (index < 0 || index >= chapters.length) {
        return;
    }

    currentChapter = index;

    const chapter = chapters[index];

    document.getElementById("subjectTitle").textContent =
        lessons[currentSubject].title + " Course";

    document.getElementById("subjectDescription").textContent =
        lessons[currentSubject].description;

    document.getElementById("chapterTitle").textContent =
        chapter.title;

    document.getElementById("chapterNumber").textContent =
        "Chapter " + (index + 1) + " of " + chapters.length;

    document.getElementById("chapterContent").innerHTML =
        chapter.content;


    // Update lesson status

    const completed = isLessonCompleted(currentSubject, index);

    const status = document.getElementById("lessonStatus");
    const completeButton = document.getElementById("completeBtn");

    if (completed) {

        status.textContent = "Completed";
        status.classList.add("done");

        completeButton.textContent = "✓ Completed";
        completeButton.classList.add("completed");
        completeButton.disabled = true;

    } else {

        status.textContent = "Not Completed";
        status.classList.remove("done");

        completeButton.textContent = "✓ Mark as Complete";
        completeButton.classList.remove("completed");
        completeButton.disabled = false;

    }


    // Update navigation buttons

    document.getElementById("previousBtn").disabled = index === 0;

    document.getElementById("nextBtn").disabled =
        index === chapters.length - 1;


    showChapterList();

}


/* =====================================
   10. SEARCH CHAPTERS
===================================== */

function searchLessons() {

    showChapterList();

}


/* =====================================
   11. PREVIOUS CHAPTER
===================================== */

function previousChapter() {

    if (currentSubject && currentChapter > 0) {
        showChapter(currentChapter - 1);
    }

}


/* =====================================
   12. NEXT CHAPTER
===================================== */

function nextChapter() {

    if (!currentSubject) {
        return;
    }

    const chapters = lessons[currentSubject].chapters;

    if (currentChapter < chapters.length - 1) {
        showChapter(currentChapter + 1);
    }

}


/* =====================================
   13. COMPLETE CHAPTER
===================================== */

function completeChapter() {

    if (!currentSubject) {
        return;
    }

    const lessonId = currentSubject + "-" + currentChapter;

    if (!completedLessons.includes(lessonId)) {

        completedLessons.push(lessonId);

        saveProgress();

        showChapter(currentChapter);

        updateProgress();

    }

}


/* =====================================
   14. UPDATE PROGRESS
===================================== */

function updateProgress() {

    const totalCompleted = completedLessons.length;

    const overallPercentage = Math.round(
        (totalCompleted / totalLessons) * 100
    );

    // Overall progress

    document.getElementById("progressText").textContent =
        overallPercentage + "%";

    document.getElementById("progressFill").style.width =
        overallPercentage + "%";

    document.getElementById("completedText").textContent =
        totalCompleted + " of " + totalLessons + " lessons completed";


    // Subject-wise progress

    Object.keys(lessons).forEach(subject => {

        const subjectTotal = lessons[subject].chapters.length;

        const subjectCompleted = lessons[subject].chapters.filter(
            (chapter, index) => isLessonCompleted(subject, index)
        ).length;

        const percentage = Math.round(
            (subjectCompleted / subjectTotal) * 100
        );

        document.getElementById(subject + "ProgressText").textContent =
            percentage + "%";

        document.getElementById(subject + "ProgressFill").style.width =
            percentage + "%";

        document.getElementById(subject + "CompletedText").textContent =
            subjectCompleted + " of " + subjectTotal + " completed";

    });

}


/* =====================================
   15. INITIALIZE WEBSITE
===================================== */

document.getElementById("searchChapter").addEventListener(
    "input",
    searchLessons
);

loadProgress();

showChapterList();

updateProgress();
