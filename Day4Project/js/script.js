
$(document).ready(function () {

    // Handle student registration form
    $("#studentForm").submit(function (e) {

        e.preventDefault();

        // Get input values
        let studentName = $("#name").val().trim();
        let studentEmail = $("#email").val().trim();

        // Email validation pattern
        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Check if fields are empty or invalid
        if (studentName === "" || !emailPattern.test(studentEmail)) {

            $("#message")
                .css("color", "#C76D4D")
                .text("Please enter a valid name and email address.");

            return;
        }

        // Check that the name contains only letters and spaces
        let namePattern = /^[A-Za-z ]+$/;

        if (!namePattern.test(studentName)) {

            $("#message")
                .css("color", "#C76D4D")
                .text("Name should contain only letters.");

            return;
        }

        // Remove empty message when first student is added
        $("#studentList .empty-message").remove();

        // Create a new list item
        let studentItem = $("<li>");

        // Create student details safely using text()
        let details = $("<div>").addClass("student-details");

        $("<span>")
            .addClass("student-name")
            .text(studentName)
            .appendTo(details);

        $("<span>")
            .addClass("student-email")
            .text(studentEmail)
            .appendTo(details);

        // Create Delete button
        let deleteButton = $("<button>")
            .text("Delete")
            .addClass("delete");

        // Add details and button to list item
        details.appendTo(studentItem);
        deleteButton.appendTo(studentItem);

        // Add student to the list
        $("#studentList").append(studentItem);

        // Update total student count
        updateStudentCount();

        // Display success message
        $("#message")
            .css("color", "#526B43")
            .text("Student added successfully!");

        // Clear form fields
        $("#studentForm")[0].reset();

    });


    // Event delegation for dynamically created Delete buttons
    $("#studentList").on("click", ".delete", function () {

        let selectedStudent = $(this).closest("li");

        selectedStudent.fadeOut(500, function () {

            $(this).remove();

            // Update student count after deletion
            updateStudentCount();

            // Display empty message if no students remain
            if ($("#studentList li").length === 0) {

                $("#studentList").html(
                    '<li class="empty-message">No students added yet.</li>'
                );

            }

            $("#message")
                .css("color", "#C76D4D")
                .text("Student record deleted.");

        });

    });


    // Hide and show student records
    $("#toggle").click(function () {

        $("#studentList").slideToggle(500);

        // Change button text
        if ($("#studentList").is(":visible")) {
            $(this).text("Show Students");
        } else {
            $(this).text("Hide Students");
        }

    });


    // Function to update student count
    function updateStudentCount() {

        let total = $("#studentList li").not(".empty-message").length;

        $("#count").text(total);

    }

});
