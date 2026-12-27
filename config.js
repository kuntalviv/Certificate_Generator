// ======================================================
// EVENT CONFIGURATIONS
// ======================================================

const event_configs = {
  "national-youth-day": {
    event_name: "National Youth Day",

    activity_name: "Swami Vivekananda's Message to Indians",

    header_title: "Swami Vivekananda's",

    header_subtitle: "Message to Indians",

    header_left_image: {
      src: "./swamiji_header.jpg",
      alt: "Swami Vivekananda",
    },

    header_right_image: {
      src: "./national_flag.jpg",
      alt: "Indian National Flag",
    },

    section_heading: "Celebrate the Message",

    description:
      "Add your name, take a selfie and create your commemorative National Youth Day certificate.",

    certificate_template: "./youth-day-certificate.jpg",

    certificate_filename: "National_Youth_Day_Certificate.png",

    name_coordinates: {
      x: 950,
      y: 650,
    },

    name_style: {
      font: "bold 40px Georgia",
      color: "black",
      align: "center",
      baseline: "middle",
    },

    photo_coordinates: {
      x: 55,
      y: 395,
      width: 320,
      height: 397.5,
    },

    photo_style: {
      corner_radius: 30,
      border_width: 8,
      border_color: "#d4af37",
    },

    share_message:
      "I participated in the National Youth Day campaign organized by Ramakrishna Math, Hyderabad. " +
      "Join me in celebrating Swami Vivekananda's inspiring message to Indians!",

    participation_url: "https://kuntalviv.github.io/speech_reader/",

    completion_message: `
            <span class="participation-icon">✦</span>

            <p class="thank-you">
                Thank you for participating!
            </p>

            <p class="invitation">
                May Swami Vivekananda's inspiring message
                awaken strength, courage, patriotism and
                the spirit of service in all of us.
            </p>

            <p class="invitation-closing">
                Happy National Youth Day! 🙏
            </p>
        `,
  },

  rally: {
    event_name: "National Youth Day",

    activity_name: "National Youth Day Rally",

    header_title: "National Youth Day",

    header_subtitle: "Youth Rally",

    header_left_image: {
      src: "./swamiji_header.jpg",
      alt: "Swami Vivekananda",
    },

    header_right_image: {
      src: "./national_flag.jpg",
      alt: "Indian National Flag",
    },

    section_heading: "Celebrate Your Participation",

    description:
      "Commemorate your participation in the National Youth Day Rally organised by Ramakrishna Math, Hyderabad, with your personalised certificate.",

    certificate_template: "./rally-certificate.jpg",

    certificate_filename: "National_Youth_Day_Rally_Certificate.png",

    name_coordinates: {
      x: 950,
      y: 650,
    },

    name_style: {
      font: "bold 40px Georgia",
      color: "black",
      align: "center",
      baseline: "middle",
    },

    photo_required: false,

    photo_coordinates: null,

    photo_style: null,

    share_message:
      "Proud to participate in the National Youth Day Rally organised by Ramakrishna Math, Hyderabad, celebrating the life and inspiring message of Swami Vivekananda!",

    participation_url: window.location.href,

    completion_message: `
        <span class="participation-icon">✦</span>

        <p class="thank-you">
            Thank you for participating in the National Youth Day Rally!
        </p>

        <p class="invitation">
            Let us carry forward Swami Vivekananda's message
            of strength, fearlessness, patriotism and selfless
            service to the nation.
        </p>

        <p class="invitation-closing">
            Arise! Awake! And stop not till the goal is reached. 🙏
        </p>
    `,
  },
};

// ======================================================
// EXTRACT EVENT AND CONFIG
// ======================================================

const params = new URLSearchParams(window.location.search);

const event_id = params.get("event_id") || "national-youth-day";

if (!Object.hasOwn(event_configs, event_id)) {
  throw new Error("Invalid event ID: " + event_id);
}

const config = event_configs[event_id];
