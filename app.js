// ======================================================
// APPLY EVENT CONFIGURATION
// ======================================================

document.title =
  config.event_name + " | " + config.activity_name;


document.getElementById("header_event_name").textContent =
  config.event_name;

document.getElementById("header_title").textContent =
  config.header_title;

document.getElementById("header_subtitle").textContent =
  config.header_subtitle;


const header_left_image =
  document.getElementById("header_left_image");

header_left_image.src = config.header_left_image.src;
header_left_image.alt = config.header_left_image.alt;


const header_right_image =
  document.getElementById("header_right_image");

header_right_image.src = config.header_right_image.src;
header_right_image.alt = config.header_right_image.alt;


document.getElementById("section_heading").textContent =
  config.section_heading;

document.getElementById("event_description").textContent =
  config.description;

document.getElementById("footer_event_name").textContent =
  config.event_name;


// ======================================================
// ELEMENTS
// ======================================================

const selfie_btn = document.getElementById("selfie_btn");
const selfie_section = document.getElementById("selfie_taker");


// ======================================================
// SELFIE STATE
// ======================================================

let selfie_section_states = {
  camera: "IDLE"
};

let media_stream = null;
let video_ele = null;
let capture_btn = null;
let retake_btn = null;
let download_btn = null;
let share_cert_btn = null;
let participation_message = null;
let canvas = null;


// ======================================================
// RESET SELFIE
// ======================================================

const reset_selfie = () => {

  selfie_btn.innerText = "Click a Selfie";

  // STOP CAMERA HARDWARE

  if (media_stream) {

    media_stream.getTracks().forEach(track => {
      track.stop();
    });

    media_stream = null;
  }


  // REMOVE VIDEO

  if (video_ele) {

    video_ele.srcObject = null;
    video_ele.remove();
    video_ele = null;
  }


  // REMOVE TEMPORARY BUTTONS

  if (capture_btn) {
    capture_btn.remove();
    capture_btn = null;
  }

  if (retake_btn) {
    retake_btn.remove();
    retake_btn = null;
  }

  if (download_btn) {
    download_btn.remove();
    download_btn = null;
  }

  if (share_cert_btn) {
    share_cert_btn.remove();
    share_cert_btn = null;
  }


  // REMOVE PARTICIPATION MESSAGE

  if (participation_message) {
    participation_message.remove();
    participation_message = null;
  }


  // REMOVE CANVAS

  if (canvas) {
    canvas.remove();
    canvas = null;
  }


  selfie_btn.style.display = "inline-block";
  selfie_btn.disabled = false;

  selfie_section_states.camera = "IDLE";
};


// ======================================================
// START CAMERA
// ======================================================

selfie_btn.addEventListener("click", async () => {

  // Stop button behaviour.

  if (selfie_btn.innerText === "Stop") {
    reset_selfie();
    return;
  }

  if (selfie_btn.innerText === "Retake") {
    reset_selfie();
  }

  selfie_btn.innerText = "Stop";

  selfie_section_states.camera = "REQUESTING";


  // ==================================================
  // REQUEST CAMERA
  // ==================================================

  try {

    media_stream =
      await navigator.mediaDevices.getUserMedia({

        video: {
          facingMode: "user",

          width: {
            ideal: 400
          },

          height: {
            ideal: 600
          }
        },

        audio: false
      });

    selfie_section_states.camera = "RUNNING";

  } catch (error) {

    alert("Camera Access is required.");

    selfie_section_states.camera = "IDLE";

    selfie_btn.innerText = "Click a Selfie";

    selfie_btn.disabled = false;

    return;
  }


  // ==================================================
  // CREATE VIDEO ELEMENT
  // ==================================================

  video_ele = document.createElement("video");

  video_ele.autoplay = true;
  video_ele.playsInline = true;
  video_ele.tabIndex = 0;

  video_ele.srcObject = media_stream;

  selfie_section.appendChild(video_ele);

  video_ele.addEventListener("loadedmetadata", () => {

    video_ele.focus();

    video_ele.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

  });


  // ==================================================
  // CREATE CAPTURE BUTTON
  // ==================================================

  capture_btn = document.createElement("button");

  capture_btn.classList.add("capture-btn");

  capture_btn.id = "capture_btn";

  capture_btn.innerText = "Capture";

  selfie_section.appendChild(capture_btn);


  // ==================================================
  // CAPTURE SELFIE
  // ==================================================

  capture_btn.addEventListener("click", async () => {

    // Prevent double capture.

    capture_btn.disabled = true;


    // ==================================================
    // LOAD CERTIFICATE TEMPLATE
    // ==================================================

    const certificate_template = new Image();

    certificate_template.src =
      config.certificate_template;

    try {

      await certificate_template.decode();

    } catch (error) {

      console.error(
        "Certificate template could not be loaded.",
        error
      );

      capture_btn.disabled = false;

      return;
    }


    // ==================================================
    // CREATE CANVAS
    // ==================================================

    canvas = document.createElement("canvas");

    canvas.id = "canvas";

    canvas.width = certificate_template.naturalWidth;
    canvas.height = certificate_template.naturalHeight;

    const ctx = canvas.getContext("2d");


    // ==================================================
    // DRAW TEMPLATE
    // ==================================================

    ctx.drawImage(
      certificate_template,
      0,
      0,
      canvas.width,
      canvas.height
    );


    // ==================================================
    // VIDEO DIMENSIONS
    // ==================================================

    const vWidth = video_ele.videoWidth;

    const vHeight = video_ele.videoHeight;

    if (!vWidth || !vHeight) {

      console.error(
        "Camera video dimensions are not available."
      );

      capture_btn.disabled = false;

      return;
    }


    // ==================================================
    // CERTIFICATE PHOTO SLOT
    // ==================================================

    const photoX = config.photo_coordinates.x;

    const photoY = config.photo_coordinates.y;

    const photoWidth = config.photo_coordinates.width;

    const photoHeight = config.photo_coordinates.height;


    let sx;
    let sy;
    let sw;
    let sh;

    const videoRatio = vWidth / vHeight;

    const photoRatio = photoWidth / photoHeight;


    // ==================================================
    // CENTER CROP
    // ==================================================

    if (videoRatio > photoRatio) {

      // Video is relatively wider.
      // Crop left and right.

      sh = vHeight;

      sw = vHeight * photoRatio;

      sx = (vWidth - sw) / 2;

      sy = 0;

    } else {

      // Video is relatively taller.
      // Crop top and bottom.

      sw = vWidth;

      sh = vWidth / photoRatio;

      sx = 0;

      sy = (vHeight - sh) / 2;
    }


    // ==================================================
    // DRAW ROUNDED SELFIE
    // ==================================================

    const cornerRadius =
      config.photo_style.corner_radius;

    const borderWidth =
      config.photo_style.border_width;


    // Save current canvas state.

    ctx.save();


    // Create rounded rectangle clipping path.

    ctx.beginPath();

    ctx.roundRect(
      photoX,
      photoY,
      photoWidth,
      photoHeight,
      cornerRadius
    );

    ctx.clip();


    // Draw selfie inside rounded rectangle.

    ctx.drawImage(

      video_ele,

      // Source
      sx,
      sy,
      sw,
      sh,

      // Destination
      photoX,
      photoY,
      photoWidth,
      photoHeight

    );


    // Remove clipping region.

    ctx.restore();


    // ==================================================
    // DRAW BORDER
    // ==================================================

    ctx.save();

    ctx.beginPath();

    ctx.roundRect(
      photoX,
      photoY,
      photoWidth,
      photoHeight,
      cornerRadius
    );

    ctx.lineWidth = borderWidth;

    ctx.strokeStyle =
      config.photo_style.border_color;

    ctx.stroke();

    ctx.restore();


    // ==================================================
    // DRAW USER NAME
    // ==================================================

    const user_name =
      document.getElementById("user_name").value;

    ctx.font = config.name_style.font;

    ctx.fillStyle = config.name_style.color;

    ctx.textAlign = config.name_style.align;

    ctx.textBaseline = config.name_style.baseline;

    ctx.fillText(
      user_name,
      config.name_coordinates.x,
      config.name_coordinates.y
    );


    // ==================================================
    // RECORD CERTIFICATE GENERATION
    // ==================================================

    await recordCertificateGeneration();


    // ==================================================
    // STOP CAMERA
    // ==================================================

    if (media_stream) {

      media_stream
        .getTracks()
        .forEach(track => {
          track.stop();
        });

      media_stream = null;
    }


    // ==================================================
    // REMOVE VIDEO
    // ==================================================

    if (video_ele) {

      video_ele.srcObject = null;

      video_ele.remove();

      video_ele = null;
    }


    // ==================================================
    // REMOVE CAPTURE BUTTON
    // ==================================================

    if (capture_btn) {

      capture_btn.remove();

      capture_btn = null;
    }


    // ==================================================
    // ADD CANVAS PREVIEW
    // ==================================================

    selfie_section.appendChild(canvas);

    selfie_section_states.camera = "PREVIEW";

    selfie_btn.innerText = "Retake";


    // ==================================================
    // DOWNLOAD CERTIFICATE
    // ==================================================

    const download_certificate = () => {

      canvas.toBlob((blob) => {

        if (!blob) {

          alert("Could not generate certificate.");

          return;
        }

        const blob_url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = blob_url;

        link.download =
          config.certificate_filename;

        document.body.appendChild(link);

        link.click();

        link.remove();


        // Don't revoke immediately — Safari/iPhone
        // may still be processing the download.

        setTimeout(() => {

          URL.revokeObjectURL(blob_url);

        }, 1000);

      }, "image/png");

    };


    // ==================================================
    // CREATE DOWNLOAD BUTTON
    // ==================================================

    download_btn = document.createElement("button");

    download_btn.innerText = "Download Certificate";

    download_btn.classList.add("download-btn");

    download_btn.addEventListener("click", () => {

      download_certificate();

    });

    selfie_section.appendChild(download_btn);


    // ==================================================
    // CREATE SHARE BUTTON
    // ==================================================

    share_cert_btn = document.createElement("button");

    share_cert_btn.innerText = "Share Certificate";

    share_cert_btn.classList.add("share-cert-btn");

    share_cert_btn.addEventListener("click", () => {

      canvas.toBlob(async (blob) => {

        if (!blob) {

          alert("Could not generate certificate.");

          return;
        }

        const file = new File(
          [blob],
          config.certificate_filename,
          {
            type: "image/png"
          }
        );

        if (
          navigator.share &&
          navigator.canShare?.({
            files: [file]
          })
        ) {

          try {

            await navigator.share({

              title: config.event_name,

              text:
                config.share_message +
                "\n\nParticipate here: " +
                config.participation_url,

              files: [file]

            });

          } catch (error) {

            console.log(
              "Share cancelled:",
              error
            );
          }

        } else {

          alert(
            "Sharing is not supported on this browser. Please download the certificate instead."
          );
        }

      }, "image/png");

    });

    selfie_section.appendChild(share_cert_btn);


    // ==================================================
    // PARTICIPATION MESSAGE
    // ==================================================

    participation_message =
      document.createElement("div");

    participation_message.classList.add(
      "participation-message"
    );

    participation_message.innerHTML =
      config.completion_message;

    selfie_section.appendChild(participation_message);

  });

});