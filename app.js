/* =========================================
   TECHCAMP ONLINE LEARNING PLATFORM
========================================= */


/* =========================================
   APPLICATION DATA
========================================= */

const courses = [

    {
        id: 1,
        title: "Web Development",
        icon: "🌐",
        description:
            "Learn how to create modern websites using HTML, CSS and JavaScript.",
        level: "Beginner",
        duration: "6 weeks"
    },

    {
        id: 2,
        title: "JavaScript",
        icon: "💛",
        description:
            "Learn programming logic and build interactive web applications.",
        level: "Intermediate",
        duration: "8 weeks"
    },

    {
        id: 3,
        title: "Artificial Intelligence",
        icon: "🤖",
        description:
            "Understand AI concepts and discover how AI can solve real-world problems.",
        level: "Beginner",
        duration: "5 weeks"
    },

    {
        id: 4,
        title: "Graphic Design",
        icon: "🎨",
        description:
            "Learn the principles of digital design and create beautiful graphics.",
        level: "Beginner",
        duration: "4 weeks"
    },

    {
        id: 5,
        title: "Digital Marketing",
        icon: "📱",
        description:
            "Learn how businesses use social media and digital platforms to grow.",
        level: "Beginner",
        duration: "4 weeks"
    },

    {
        id: 6,
        title: "Cybersecurity",
        icon: "🔐",
        description:
            "Learn the fundamentals of protecting information and digital systems.",
        level: "Intermediate",
        duration: "8 weeks"
    }

];


let state = {

    selectedCourses:
        JSON.parse(
            localStorage.getItem(
                "selectedCourses"
            ) || "[]"
        ),

    messages:
        JSON.parse(
            localStorage.getItem(
                "messages"
            ) || "[]"
        ),

    completedLessons:
        Number(
            localStorage.getItem(
                "completedLessons"
            ) || 0
        ),

    lessons:
        JSON.parse(
            localStorage.getItem(
                "lessons"
            ) || "[]"
        )

};


function saveState() {

    localStorage.setItem(
        "selectedCourses",
        JSON.stringify(
            state.selectedCourses
        )
    );


    localStorage.setItem(
        "messages",
        JSON.stringify(
            state.messages
        )
    );


    localStorage.setItem(
        "completedLessons",
        state.completedLessons
    );


    localStorage.setItem(
        "lessons",
        JSON.stringify(
            state.lessons
        )
    );

}


/* =========================================
   ELEMENTS
========================================= */

const pageContent =
    document.getElementById(
        "pageContent"
    );

const pageTitle =
    document.getElementById(
        "pageTitle"
    );


const sidebar =
    document.getElementById(
        "sidebar"
    );


/* =========================================
   DASHBOARD
========================================= */

function renderDashboard() {

    pageTitle.textContent =
        "Welcome back, Learner 👋";


    const completed =
        state.completedLessons;


    const progress =
        Math.min(
            100,
            completed * 10
        );


    pageContent.innerHTML = `

        <div class="container">


            <section class="hero">

                <div>

                    <p class="small-title">
                        LEARN AT YOUR OWN PACE
                    </p>

                    <h2>
                        Your Future Starts With
                        What You Choose To Learn.
                    </h2>

                    <p>

                        TECHCAMP gives you the freedom
                        to choose the technology skills
                        you want to learn, connect with
                        teachers and other learners,
                        schedule lessons and track your
                        progress.

                    </p>


                    <div class="hero-buttons">

                        <button
                            class="primary-button"
                            onclick="navigate('courses')"
                        >
                            Explore Courses
                        </button>


                        <button
                            class="white-button"
                            onclick="navigate('schedule')"
                        >
                            View Lesson Schedule
                        </button>

                    </div>

                </div>


                <div class="hero-icon">

                    💻

                </div>

            </section>


            <!-- STATS -->

            <div class="stats">


                <div class="card stat-card">

                    <div>

                        <div class="muted">
                            My Courses
                        </div>

                        <div class="stat-number">
                            ${state.selectedCourses.length}
                        </div>

                    </div>

                    <div class="stat-icon">
                        📚
                    </div>

                </div>


                <div class="card stat-card">

                    <div>

                        <div class="muted">
                            Lessons Completed
                        </div>

                        <div class="stat-number">
                            ${completed}
                        </div>

                    </div>

                    <div class="stat-icon">
                        🎓
                    </div>

                </div>


                <div class="card stat-card">

                    <div>

                        <div class="muted">
                            Learning Progress
                        </div>

                        <div class="stat-number">
                            ${progress}%
                        </div>

                    </div>

                    <div class="stat-icon">
                        📊
                    </div>

                </div>


                <div class="card stat-card">

                    <div>

                        <div class="muted">
                            Groups
                        </div>

                        <div class="stat-number">
                            3
                        </div>

                    </div>

                    <div class="stat-icon">
                        👥
                    </div>

                </div>

            </div>


            <!-- COURSES -->

            <div class="section-heading">

                <h2>
                    Choose What You Want To Learn
                </h2>


                <button
                    class="primary-button"
                    onclick="navigate('courses')"
                >
                    View All
                </button>

            </div>


            <div class="course-grid">

                ${courses.slice(0,3).map(
                    createCourseCard
                ).join("")}

            </div>


            <!-- UPCOMING LESSON -->

            <div class="section-heading">

                <h2>
                    Upcoming Lesson
                </h2>

            </div>


            <div class="card">

                ${
                    state.lessons.length

                    ?

                    `
                    <div class="lesson-row">

                        <div class="lesson-time">

                            ${state.lessons[0].time}

                        </div>

                        <div>

                            <h3>
                                ${state.lessons[0].title}
                            </h3>

                            <p>
                                ${state.lessons[0].date}
                            </p>

                        </div>

                        <button
                            class="primary-button"
                            onclick="openLesson(
                                '${state.lessons[0].title}'
                            )"
                        >
                            Join
                        </button>

                    </div>
                    `

                    :

                    `
                    <p class="muted">

                        You don't have a lesson
                        scheduled yet.

                        Go to Lesson Schedule
                        to create one.

                    </p>
                    `

                }

            </div>

        </div>

    `;

}


/* =========================================
   COURSE CARD
========================================= */

function createCourseCard(course) {

    const enrolled =
        state.selectedCourses.includes(
            course.id
        );


    return `

        <div class="course-card">

            <div class="course-top">

                ${course.icon}

            </div>


            <div class="course-content">

                <h3>
                    ${course.title}
                </h3>


                <p>
                    ${course.description}
                </p>


                <div class="course-meta">

                    <span>
                        ${course.level}
                    </span>

                    <span>
                        ${course.duration}
                    </span>

                </div>


                <button
                    class="course-button"
                    onclick="selectCourse(${course.id})"
                >

                    ${
                        enrolled
                        ?
                        "✓ Learning"
                        :
                        "Start Learning"
                    }

                </button>

            </div>

        </div>

    `;

}


/* =========================================
   COURSES PAGE
========================================= */

function renderCourses() {

    pageTitle.textContent =
        "Choose What You Want To Learn 📚";


    pageContent.innerHTML = `

        <div class="container">


            <div class="card">

                <p class="small-title">
                    YOUR CHOICE
                </p>

                <h2>
                    What would you like to learn?
                </h2>

                <p class="muted">

                    You are in control of your
                    learning journey.

                    Select any course that interests
                    you. You can change your choices
                    at any time.

                </p>

            </div>


            <div
                class="course-grid"
                style="margin-top:20px"
            >

                ${courses.map(
                    createCourseCard
                ).join("")}

            </div>

        </div>

    `;

}


/* =========================================
   SELECT COURSE
========================================= */

function selectCourse(id) {

    if (
        state.selectedCourses.includes(id)
    ) {

        state.selectedCourses =
            state.selectedCourses.filter(
                courseId =>
                    courseId !== id
            );

        showMessage(
            "Course removed from your learning list."
        );

    }

    else {

        state.selectedCourses.push(id);

        showMessage(
            "Course added to your learning list 🎓"
        );

    }


    saveState();

    renderCourses();

}


/* =========================================
   LESSONS PAGE
========================================= */

function renderLessons() {

    pageTitle.textContent =
        "My Lessons 🎓";


    const myCourses =
        courses.filter(course =>
            state.selectedCourses.includes(
                course.id
            )
        );


    pageContent.innerHTML = `

        <div class="container">

            <div class="section-heading">

                <div>

                    <p class="small-title">
                        YOUR LEARNING
                    </p>

                    <h2>
                        My Lessons
                    </h2>

                </div>

            </div>


            ${
                myCourses.length

                ?

                `<div class="course-grid">

                    ${myCourses.map(
                        createCourseCard
                    ).join("")}

                </div>`

                :

                `

                <div class="card">

                    <h3>
                        You haven't selected
                        a course yet.
                    </h3>

                    <p class="muted">

                        Choose what you want
                        to learn and your courses
                        will appear here.

                    </p>

                    <br>

                    <button
                        class="primary-button"
                        onclick="navigate('courses')"
                    >
                        Explore Courses
                    </button>

                </div>

                `

            }

        </div>

    `;

}


/* =========================================
   GROUPS PAGE
========================================= */

function renderGroups() {

    pageTitle.textContent =
        "Teacher & Learner Groups 👥";


    const groups = [

        {
            icon: "👩🏽‍🏫",
            title: "Web Development Group",
            members: "Teacher + 24 learners",
            description:
                "Discuss HTML, CSS, JavaScript and web projects."
        },

        {
            icon: "🤖",
            title: "AI Learning Group",
            members: "Teacher + 18 learners",
            description:
                "Explore artificial intelligence and modern AI tools."
        },

        {
            icon: "🎨",
            title: "Design Community",
            members: "Teacher + 16 learners",
            description:
                "Share designs, ideas and creative projects."
        }

    ];


    pageContent.innerHTML = `

        <div class="container">

            <div class="card">

                <p class="small-title">
                    LEARN TOGETHER
                </p>

                <h2>
                    Teacher & Learner Groups
                </h2>

                <p class="muted">

                    Learning becomes easier when
                    teachers and learners can
                    communicate, share ideas and
                    work together.

                </p>

            </div>


            <div
                class="group-grid"
                style="margin-top:20px"
            >

                ${groups.map(group => `

                    <div class="group-card">

                        <div class="group-avatar">
                            ${group.icon}
                        </div>

                        <h3>
                            ${group.title}
                        </h3>

                        <p>
                            ${group.members}
                        </p>

                        <p>
                            ${group.description}
                        </p>

                        <button
                            onclick="joinGroup('${group.title}')"
                        >
                            Join Group
                        </button>

                    </div>

                `).join("")}

            </div>

        </div>

    `;

}


/* =========================================
   JOIN GROUP
========================================= */

function joinGroup(groupName) {

    showMessage(
        `You joined ${groupName} 👥`
    );

}


/* =========================================
   CHAT PAGE
========================================= */

function renderChat() {

    pageTitle.textContent =
        "Chat With Your Learning Community 💬";


    pageContent.innerHTML = `

        <div class="container">

            <div class="chat-layout">


                <!-- CHAT USERS -->

                <div class="chat-list">

                    <h3>
                        Conversations
                    </h3>


                    <div class="chat-user">

                        <strong>
                            👩🏽‍🏫 Teacher Sarah
                        </strong>

                        <small>
                            Web Development
                        </small>

                    </div>


                    <div class="chat-user">

                        <strong>
                            👨🏽‍💻 Web Dev Group
                        </strong>

                        <small>
                            24 learners
                        </small>

                    </div>


                    <div class="chat-user">

                        <strong>
                            🤖 AI Group
                        </strong>

                        <small>
                            18 learners
                        </small>

                    </div>

                </div>


                <!-- CHAT WINDOW -->

                <div class="chat-window">


                    <div class="chat-header">

                        <div>

                            <strong>
                                Teacher Sarah
                            </strong>

                            <small
                                style="
                                    display:block;
                                    color:#20a36a
                                "
                            >
                                ● Online
                            </small>

                        </div>


                        <div
                            class="call-actions-small"
                        >

                            <button
                                onclick="openCallModal()"
                            >
                                📞
                            </button>

                            <button
                                onclick="openCallModal()"
                            >
                                📹
                            </button>

                        </div>

                    </div>


                    <div
                        class="messages"
                        id="messages"
                    >

                        ${
                            state.messages.length

                            ?

                            state.messages
                                .map(
                                    createMessage
                                )
                                .join("")

                            :

                            `

                            <div class="message">

                                Hello! 👋

                                Welcome to
                                TECHCAMP.

                                What would you
                                like to learn?

                                <small>
                                    Teacher Sarah
                                </small>

                            </div>

                            `

                        }

                    </div>


                    <div class="chat-input">

                        <input
                            type="text"
                            id="chatInput"
                            placeholder="Type your message..."
                            onkeydown="
                                if(event.key==='Enter')
                                sendMessage()
                            "
                        >


                        <button
                            onclick="sendMessage()"
                        >
                            Send
                        </button>

                    </div>

                </div>

            </div>

        </div>

    `;


    scrollMessages();

}


/* =========================================
   CREATE MESSAGE
========================================= */

function createMessage(message) {

    return `

        <div
            class="message ${
                message.sender === "me"
                ? "me"
                : ""
            }"
        >

            ${escapeHTML(
                message.text
            )}

            <small>
                ${message.sender === "me"
                    ? "You"
                    : "Teacher Sarah"
                }
            </small>

        </div>

    `;

}


/* =========================================
   SEND MESSAGE
========================================= */

function sendMessage() {

    const input =
        document.getElementById(
            "chatInput"
        );


    if (!input) return;


    const text =
        input.value.trim();


    if (!text) return;


    state.messages.push({

        sender: "me",

        text: text,

        time:
            new Date().toLocaleTimeString()

    });


    saveState();

    renderChat();


    /*
      Demo teacher reply.
      In a real application this would
      come from Socket.IO / backend.
    */

    setTimeout(() => {

        state.messages.push({

            sender: "teacher",

            text:
                "Thanks for your message! Your teacher will respond shortly. 👩🏽‍🏫",

            time:
                new Date().toLocaleTimeString()

        });


        saveState();

        renderChat();

    }, 1000);

}


/* =========================================
   SCROLL CHAT
========================================= */

function scrollMessages() {

    const messages =
        document.getElementById(
            "messages"
        );


    if (messages) {

        messages.scrollTop =
            messages.scrollHeight;

    }

}


/* =========================================
   SCHEDULE PAGE
========================================= */

function renderSchedule() {

    pageTitle.textContent =
        "Lesson Schedule 📅";


    pageContent.innerHTML = `

        <div class="container">


            <div class="card">

                <p class="small-title">
                    PLAN YOUR LEARNING
                </p>

                <h2>
                    Schedule A Lesson
                </h2>

                <br>


                <form
                    id="lessonForm"
                    class="form"
                >

                    <label>

                        Lesson

                        <select
                            id="lessonCourse"
                            required
                        >

                            <option value="">
                                Choose a course
                            </option>

                            ${courses.map(
                                course => `

                                <option
                                    value="${course.title}"
                                >
                                    ${course.title}
                                </option>

                                `
                            ).join("")}

                        </select>

                    </label>


                    <label>

                        Date

                        <input
                            type="date"
                            id="lessonDate"
                            required
                        >

                    </label>


                    <label>

                        Time

                        <input
                            type="time"
                            id="lessonTime"
                            required
                        >

                    </label>


                    <button
                        class="primary-button"
                    >
                        Schedule Lesson
                    </button>

                </form>

            </div>


            <div class="section-heading">

                <h2>
                    My Scheduled Lessons
                </h2>

            </div>


            <div class="schedule-list">

                ${
                    state.lessons.length

                    ?

                    state.lessons.map(
                        lesson => `

                        <div class="lesson-row">

                            <div class="lesson-time">

                                ${lesson.time}

                            </div>


                            <div>

                                <h3>
                                    ${lesson.title}
                                </h3>

                                <p>
                                    ${lesson.date}
                                </p>

                            </div>


                            <button
                                class="primary-button"
                                onclick="
                                    openLesson(
                                        '${lesson.title}'
                                    )
                                "
                            >

                                Start

                            </button>

                        </div>

                        `
                    ).join("")

                    :

                    `<div class="card">

                        <p class="muted">
                            No lessons scheduled yet.
                        </p>

                    </div>`

                }

            </div>

        </div>

    `;


    document
        .getElementById(
            "lessonForm"
        )
        .addEventListener(
            "submit",

            function(event) {

                event.preventDefault();


                const title =
                    document
                        .getElementById(
                            "lessonCourse"
                        )
                        .value;


                const date =
                    document
                        .getElementById(
                            "lessonDate"
                        )
                        .value;


                const time =
                    document
                        .getElementById(
                            "lessonTime"
                        )
                        .value;


                state.lessons.push({

                    title,

                    date,

                    time

                });


                saveState();

                renderSchedule();


                showMessage(
                    "Lesson scheduled successfully 📅"
                );

            }

        );

}


/* =========================================
   PROGRESS PAGE
========================================= */

function renderProgress() {

    pageTitle.textContent =
        "My Learning Progress 📊";


    const total =
        state.selectedCourses.length;


    const completed =
        state.completedLessons;


    const percentage =
        Math.min(
            100,
            completed * 10
        );


    pageContent.innerHTML = `

        <div class="container">

            <div class="card">

                <p class="small-title">
                    YOUR ACHIEVEMENT
                </p>

                <h2>
                    Keep Learning 🚀
                </h2>


                <div
                    class="progress-box"
                >

                    <div class="progress-label">

                        <span>
                            Overall Progress
                        </span>

                        <strong>
                            ${percentage}%
                        </strong>

                    </div>


                    <div class="progress">

                        <div
                            class="progress-bar"
                            style="
                                width:${percentage}%
                            "
                        ></div>

                    </div>

                </div>

            </div>


            <div class="stats">


                <div class="card">

                    <p class="muted">
                        Courses Selected
                    </p>

                    <div class="stat-number">
                        ${total}
                    </div>

                </div>


                <div class="card">

                    <p class="muted">
                        Lessons Completed
                    </p>

                    <div class="stat-number">
                        ${completed}
                    </div>

                </div>


                <div class="card">

                    <p class="muted">
                        Current Level
                    </p>

                    <div class="stat-number">
                        ${
                            completed >= 5
                            ? "Advanced"
                            : completed >= 2
                            ? "Intermediate"
                            : "Beginner"
                        }
                    </div>

                </div>

            </div>

        </div>

    `;

}


/* =========================================
   LESSON TIMER
========================================= */

let lessonSeconds = 30 * 60;

let lessonTimer = null;


function openLesson(title) {

    document
        .getElementById(
            "lessonModalTitle"
        )
        .textContent = title;


    document
        .getElementById(
            "lessonModalDescription"
        )
        .textContent =
        "Focus on your lesson and learn at your own pace.";


    document
        .getElementById(
            "lessonModal"
        )
        .classList.remove(
            "hidden"
        );

}


function closeLessonModal() {

    document
        .getElementById(
            "lessonModal"
        )
        .classList.add(
            "hidden"
        );

}


function startLessonTimer() {

    if (lessonTimer) return;


    lessonTimer =
        setInterval(() => {

            lessonSeconds--;


            updateLessonTimer();


            if (
                lessonSeconds <= 0
            ) {

                clearInterval(
                    lessonTimer
                );

                lessonTimer = null;


                showMessage(
                    "Lesson time completed 🎓"
                );

            }

        }, 1000);

}


function pauseLessonTimer() {

    clearInterval(
        lessonTimer
    );

    lessonTimer = null;

}


function resetLessonTimer() {

    pauseLessonTimer();


    lessonSeconds =
        30 * 60;


    updateLessonTimer();

}


function updateLessonTimer() {

    const minutes =
        Math.floor(
            lessonSeconds / 60
        );


    const seconds =
        lessonSeconds % 60;


    document
        .getElementById(
            "lessonTimer"
        )
        .textContent =

        `${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`;

}


/* =========================================
   COMPLETE LESSON
========================================= */

function completeLesson() {

    state.completedLessons++;

    saveState();


    closeLessonModal();


    showMessage(
        "Lesson completed! Great work 🎉"
    );


    navigate(
        "progress"
    );

}


/* =========================================
   CALL SYSTEM
========================================= */

function openCallModal() {

    document
        .getElementById(
            "callModal"
        )
        .classList.remove(
            "hidden"
        );

}


function closeCallModal() {

    document
        .getElementById(
            "callModal"
        )
        .classList.add(
            "hidden"
        );

}


function startCall(type) {

    document
        .getElementById(
            "callStatus"
        )
        .textContent =
        `${type} call starting... 📞`;


    setTimeout(() => {

        document
            .getElementById(
                "callStatus"
            )
            .textContent =
            `Demo ${type} call connected.`;

    }, 1000);

}


/* =========================================
   NAVIGATION
========================================= */

function navigate(page) {

    document
        .querySelectorAll(
            ".nav-link"
        )
        .forEach(button => {

            button.classList.toggle(
                "active",

                button.dataset.page ===
                page
            );

        });


    if (page === "dashboard") {

        renderDashboard();

    }


    if (page === "courses") {

        renderCourses();

    }


    if (page === "lessons") {

        renderLessons();

    }


    if (page === "groups") {

        renderGroups();

    }


    if (page === "chat") {

        renderChat();

    }


    if (page === "schedule") {

        renderSchedule();

    }


    if (page === "progress") {

        renderProgress();

    }


    sidebar.classList.remove(
        "open"
    );


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================================
   NAV BUTTONS
========================================= */

document
    .querySelectorAll(
        ".nav-link"
    )
    .forEach(button => {

        button.addEventListener(
            "click",

            () => {

                navigate(
                    button.dataset.page
                );

            }

        );

    });


/* =========================================
   MOBILE MENU
========================================= */

document
    .getElementById(
        "mobileMenu"
    )
    .addEventListener(
        "click",

        () => {

            sidebar.classList.toggle(
                "open"
            );

        }

    );


/* =========================================
   MESSAGE
========================================= */

function showMessage(message) {

    alert(message);

}


/* =========================================
   ESCAPE HTML
========================================= */

function escapeHTML(text) {

    return String(text)
        .replace(
            /[&<>"']/g,

            character => {

                const map = {

                    "&": "&amp;",
                    "<": "&lt;",
                    ">": "&gt;",
                    '"': "&quot;",
                    "'": "&#039;"

                };

                return map[character];

            }
        );

}


/* =========================================
   START APP
========================================= */

renderDashboard();
a