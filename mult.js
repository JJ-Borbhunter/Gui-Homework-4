/*
File: mult.js
GUI Assignment: Creating an Interactive Dynamic Table
James Bord, UMass Lowell Computer Science, james_bord@student.uml.edu
Copyright (c) 2021 by Bord. All rights reserved. May be freely copied or
excerpted for educational purposes with credit to the author.
updated by JB on June 8, 2026
*/



// main function of the application, generates the table
function generate_multiplication_table(x_min, x_max, y_min, y_max) {

    // PROGRAM EXECUTION

    // aquire handle for the table container
    const table_cont = document.getElementById("table-container");

    // empty the table container and error container for resubmissions or resolved errors
    table_cont.innerHTML = "";

    // make a table with a nice border
    const table = document.createElement("table");
    table.style.border = "2px solid black";


    // make header row using th elements for clarity
    const header_row = table.insertRow();
    // make the right hand box and corner of the table a header box with the multiplication symbol
    const empty_cell = document.createElement("th");
    empty_cell.innerHTML = "✖️";
    header_row.appendChild(empty_cell);

    // Fill the header row with the row range
    for(let j = x_min; j <= x_max; j++) {
        const header_cell = document.createElement("th");
        header_cell.innerHTML = String(j);
        header_row.appendChild(header_cell);
    }

    // Process columns
    for(let i = y_min; i <= y_max; i++) {

        // fill the header column with the column range
        const row = table.insertRow();
        const header_cell = document.createElement("th");
        header_cell.innerHTML = String(i);
        row.appendChild(header_cell);

        // fill the rest of the column with the actual multiplication results
        for(let j = x_min; j <= x_max; j++) {
            const cell = row.insertCell();
            cell.innerHTML = String(i * j);
        }
    }

    // Display the table
    table_cont.appendChild(table);
}





// Block that executes once the page is fully loaded.
$(document).ready(function() {

    // Add cusom method to evaluate less than or equal conditions
    $.validator.addMethod(
        "lessThanOrEqual",
        function(value, element, param) {
            if(($(param.trim()).val() == "")) {
                return true;
            }
            return Number(value) <= Number($(param).val());
        },
        "Invalid range. Min is greater than max."
    );

    // Add custom method to check if the range is <= 301 numbers
    $.validator.addMethod(
        "rangeSize",
        function(value, element, params) {
            const min = Number($(params[0]).val());
            const max = Number($(params[1]).val());

            return (max - min) <= 301;
        },
        "Range cannot exceed 301 numbers."
    );

    $.validator.addMethod(
        "integer",
        function(value, element, param) {
            return !value.includes('.');
        },
        "Value must be an integer."
    );

    // Establish rules for each field.
    $("#mult-form").validate({

        // all fields are requried and numbers.
        // Minimums require themselves to be less than or equal to the maximums
        // Maximums require themselves to be 301 numbers or less form the minimums
        rules: {
            min_x: {
                required: true,
                number: true,
                lessThanOrEqual: "#max-x",
                integer: true
            },

            max_x: {
                required: true,
                number: true,
                rangeSize: ["#min-x", "#max-x"],
                integer: true
            },

            min_y: {
                required: true,
                number: true,
                lessThanOrEqual: "#max-y",
                integer: true
            },

            max_y: {
                required: true,
                number: true,
                rangeSize: ["#min-y", "#max-y"],
                integer: true
            }
        },

        // Custom error messages
        messages: {
            min_x: {
                required: "Please enter a row minimum.",
                number: "Please enter a valid number.",
                lessThanOrEqual: "Your row minimum must be less than or equal to your row maximum.",
            },

            min_y: {
                required: "Please enter a column minimum.",
                number: "Please enter a valid number.",
                lessThanOrEqual: "Your column minimum must be less than or equal to your column maximum.",
            },

            max_x: {
                required: "Please enter a row maximum.",
                number: "Please enter a valid number.",
                rangeSize: "Row range cannot exceed 301 numbers."
            },

            max_y: {
                required: "Please enter a row maximum.",
                number: "Please enter a valid number.",
                rangeSize: "Column range cannot exceed 301 numbers."
            }
        },

        // original submit onclick but made cleaner by jquery
        submitHandler: function(form) {


            const x_min = Number($("#min-x").val());
            const x_max = Number($("#max-x").val());
            const y_min = Number($("#min-y").val());
            const y_max = Number($("#max-y").val());

            generate_multiplication_table(
                x_min,
                x_max,
                y_min,
                y_max
            );

            return false;
        }
    });

    // link minimums and maximums on input 
    $("#max-x, #min-x").on(
        "input change",
        function(form) {
            if ($("#min-x").val() !== "" &&
                $("#max-x").val() !== "") {
                $("#max-x, #min-x").valid();
            }
        }
    );

    $("#max-y, #min-y").on(
        "input change",
        function(form) {
            if ($("#min-y").val() !== "" &&
                $("#max-y").val() !== "") {
                $("#max-y, #min-y").valid();
            }
        }
    );
});
