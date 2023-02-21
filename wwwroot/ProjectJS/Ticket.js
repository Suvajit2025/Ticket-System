$(function () {
    $("#btnAddticket").click(function () {
        $('#modalAddticket').modal('show');
    });
    $("#btnClose").click(function () {
        $('#modalAddticket').modal('hide');
    });

    // Initilize survey counter 
    let surveyno = 0;
    let questionno = 1;
    Default();
    function Default() {
        // Date Format from JQuery UI
        $("txtStartDate")
        $("#txtStartDate").datepicker({
            dateFormat: 'dd-M-yy'
        });
        $("#txtEndDate").datepicker({
            dateFormat: 'dd-M-yy'
        });

        // Max Survey No Generated
        let url = "Surveylistactive";
        $.get(url, function (data) {
            $("#SurveyContainer").empty();
            data.map(function (x) {
                //console.log(x);
                GenerateSurvey(x.idSurvey, x.code, x.name, x.remarks, x.startDate, x.publish);
                surveyno = x.autono;
                ResponseDatavalue(x.idSurvey);
            });
        });
    }
    function GenerateSurvey(IDSurvey, No, Name, Remarks, StartDate, Publish) {    
        let txt = "";
        txt = txt + "<div class='col-md-3 mt-2'>";
        txt = txt + "<div class='card surveyCard'>";
        txt = txt + "<div class='card-header d-flex justify-content-between align-items-center bg-white'>";
        txt = txt + "<div class='d-flex align-items-center justify-content-between w-100'>";
        txt = txt + "<span class='card-icon text-secondary bg-blue px-2 d-block rounded'>" + No + "</span>";
        txt = txt + "<div class='bg-white'>"
        txt = txt + "<span class='small fw-light text-secondary'> Date :" + StartDate + "</span>";
        txt = txt + "</div>";
        txt = txt + "</div>";
        txt = txt + "</div>";
        txt = txt + "<div class='card-body bg-custom-light'>";
        txt = txt + "<h6 class='card-title mt-2 text-uppercase'>" + Name + "</h6>";
        txt = txt + "<p class='card-text mt-2' id='lblRemarks'>" + Remarks + "</p>";
        txt = txt + "</div>";
        txt = txt + "<div class='card-footer bg-custom-light d-flex align-items-center justify-content-between'>";
        txt = txt + "<div class='d-block'>";
        txt = txt + "<span class='text-black-50' id='lblResponse" + IDSurvey + "'>Responses: <label id='lblResponseVal' data-value=" + IDSurvey + ">0</label></span>";
        txt = txt + "</div>";
        txt = txt + "<div class='dropup'>";
        txt = txt + "<div class='option-icon d-flex align-items-center justify-content-center rounded' id='dropdownMenuButton1' data-bs-toggle='dropdown' aria-expanded='false'>";
        txt = txt + "<i class='fa-solid fa-ellipsis-vertical fs-6'></i>";
        txt = txt + "</div>";
        txt = txt + "<ul class='dropdown-menu submenu' aria-labelledby='dropdownMenuButton1'>";
        txt = txt + "<li><a class='dropdown-item lblEdit' data-value=" + IDSurvey + ">Edit Survey</a></li>";
        txt = txt + "<li><a class='dropdown-item lblShare' data-value=" + IDSurvey + ">Share Link</a></li>";
        if (Publish == false) {
            txt = txt + "<li><a class='dropdown-item lblDetail' data-value=" + IDSurvey + ">Add / Edit Question</label></li>";
        }
        else {
            txt = txt + "<li><label class='dropdown-item bg-light text-muted' data-value=" + IDSurvey + ">Add / Edit Question</label></li>";
        }
        txt = txt + "<li><a class='dropdown-item lblPublish' data-value=" + IDSurvey + ">Publish</a></li>";
        txt = txt + "<li><a class='dropdown-item lblResponse' data-value=" + IDSurvey + ">Responses</a></li>";
        txt = txt + "<li><a class='dropdown-item lblRemove' data-value=" + IDSurvey + ">Remove</a></li>";
        txt = txt + "</ul>";
        txt = txt + "</div>";
        txt = txt + "</div>";
        txt = txt + "</div>";
        txt = txt + "</div>";
        $("#SurveyContainer").append(txt);
    }
    function ResponseDatavalue(respID) {
        let url = "Surveylistresponseactive";
        $.get(url, function (data) {
            //$("#SurveyContainer").empty();
            let count = 0;
            data.map(function (x) {
                //console.log(x);
                if (respID == x.idSurvey) {
                    count = count + 1;
                    $("#lblResponse" + respID).find("#lblResponseVal").text(count);
                    $("#lblResponse" + respID).removeClass("text-black-50");
                    $("#lblResponse" + respID).addClass("text-primary fw-bold");
                }
            });
            //console.log(data);
        });
    }
    // Survey Open
    $("#btnAdd").on("click", function () {
        $("#hdIDSurvey").val("0");
        $("#txtName").val("");
        $("#txtRemarks").val("");
        $("#txtStartDate").val("");
        $("#txtEndDate").val("");
        $("#lblHeader").text("");
        $("#ModalSurveyAdd").modal('show');
    });
    // Survey Close
    $("#btnClose").on("click", function () {
        $("#ModalSurveyAdd").modal('hide');
    });
    // Survey Detail show
    $("#btnCloseDetail").on("click", function () {
        $("#ModalSurveyDetail").modal('hide');
    });
    // Individual Survey Save
    $("#btnCreate").on("click", function () {
        if(surveyVal() == true){
            let url = "SaveSurvey";
            let param = {
                IDSurvey: $("#hdIDSurvey").val(),
                Name: $("#txtName").val(),
                Remarks: $("#txtRemarks").val(),
                StartDate: $("#txtStartDate").val(),
                EndDate: $("#txtEndDate").val(),
                EntryUser: $("#hdUser").val()
            }
            $.get(url, param, function (data) {
                //console.log(data);
                Default();
            });
        }
    });
    // Survey Edit
    $("#SurveyContainer").on('click', '.lblEdit', function () {
        let idSurvey = $(this).attr("data-value");
        //if(surveyVal() == true){
            let url = "SurveyDetail";
            let param = { IDSurvey: idSurvey };
            $.get(url, param, function (data) {
                data.map(function (x) {
                    $("#hdIDSurvey").val(x.idSurvey);
                    $("#txtName").val(x.name);
                    $("#txtRemarks").val(x.remarks);
                    $("#txtStartDate").val(x.startDate);
                    $("#txtEndDate").val(x.endDate);
                    $("#lblHeader").text(x.code);
                    $("#ModalSurveyAdd").modal('show');
                });
            });
        //}
    });
    function surveyVal() {
        if ($("#txtName").val() == '') {
            //alert("User name is missing....");
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Survey name is missing!',
                //timer: 1500
            });
            $("#txtName").focus();
            return false;
        }
        if ($("#txtRemarks").val() == '') {
            //alert("User password is missing....");
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Survey details is missing!',
                timer:1500
            });
            $("#txtRemarks").focus();
            return false;
        }
        if ($("#txtStartDate").val() == '') {
            //alert("User password is missing....");
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Must add a Start Date!',
                timer:1500
            });
            $("#txtStartDate").focus();
            return false;
        }
        if ($("#txtEndDate").val() == '') {
            //alert("User password is missing....");
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Must add an End Date!',
                timer:1500
            });
            $("#txtEndDate").focus();
            return false;
        }
        return true;
    }

    //Survey Remove
    $("#SurveyContainer").on('click', '.lblRemove', function () {
        let idSurvey = $(this).attr("data-value");
        let url = "SurveyRemove";
        let param = {
            IDSurvey: idSurvey,
            EntryUser: 'Admin'
        };
        if (confirm("Do you really want to remove the survey ?") == true) {
            $.get(url, param, function (data) {
                Default();
            });
        }
    });

    //Survey Publish
    $("#SurveyContainer").on('click', '.lblPublish', function () {
        let idSurvey = $(this).attr("data-value");
        let url = "SurveyPublish";
        let param = {
            IDSurvey: idSurvey,
            EntryUser: 'Admin'
        };
        if (confirm("Do you want to publish the survey ?") == true) {
            //let addOpt = $(this).parent("li").parent().find(".lblDetail");
            $.get(url, param, function (data) {
                Default();
                location.reload(true);
                //addOpt.css({ "display": "none" });
            });
        }
    });
    $("#btnPublish").on("click", function () {
        let idSurvey = $("#hdIDSurveyDetail").val();
        console.log(idSurvey);
        let url = "SurveyPublish";
        let param = {
            IDSurvey: idSurvey,
            EntryUser: 'Admin'
        };
        if (confirm("Do you want to publish the survey ?") == true) {
            //let addOpt = $(this).parent("li").parent().find(".lblDetail");
            $.get(url, param, function (data) {
                Default();
                location.reload(true);
                //addOpt.css({ "display": "none" });
            });
        }
    });

    //Survey Add Details
    $("#SurveyContainer").on('click', '.lblDetail', function () {
        let idSurvey = $(this).attr("data-value");
        let url = "SurveyDetail";
        let param = {
            IDSurvey: idSurvey,
        };
        $.get(url, param, function (data) {
            //console.log(data);
            data.map(function (x) {
                $("#hdIDSurveyDetail").val(x.idSurvey);
                $("#lblHeaderDetail").text(x.code);
                $("#txtTitle").val(x.name);
                $("#txtDescription").val(x.remarks);
                $("#ModalSurveyDetail").modal('show');
            });
        });

        let url1 = "Surveycheckdetailinfo";
        let param1 = { "IDSurvey": idSurvey };
        //console.log(param);
        $.get(url1, param1, function (data1) {
            //console.log(data);
            if (data1 == '1') {
                //alert(data);
                let url = "Surveydetailshow";
                $.get(url, param1, function (data2) {
                    //console.log(data2);
                    $("#QuestionContainer").empty();
                    let index = 1;
                    let divName = "";
                    data2.map(function (x) {
                        divName = "question" + index;
                        console.log(x);
                        ShowQuestion(x.questionNo, x.questionType, x.questionText, x.questionDesc, x.answerType, x.answerText, x.answerTextMarks, x.answerTextArea, x.answerTextAreaMarks, x.answerCheckbox1, x.answerCheckbox2, x.answerCheckbox3, x.answerCheckbox4, x.answerCheckboxText1, x.answerCheckboxText2, x.answerCheckboxText3, x.answerCheckboxText4, x.answerCheckbox1Marks, x.answerCheckbox2Marks, x.answerCheckbox3Marks, x.answerCheckbox4Marks, x.answerRadio1, x.answerRadio2, x.answerRadio3, x.answerRadio4, x.answerRadioText1, x.answerRadioText2, x.answerRadioText3, x.answerRadioText4, x.answerRadio1Marks, x.answerRadio2Marks, x.answerRadio3Marks, x.answerRadio4Marks, divName);
                        index++;
                    });
                });
            }
            else {
                $("#QuestionContainer").empty();
            }
        });
    });

    function ShowQuestion(questionno, questionType, questionText, questionDesc, answerType, answerText, answerTextMarks, answerTextArea, answerTextAreaMarks, answerCheckbox1, answerCheckbox2, answerCheckbox3, answerCheckbox4, answerCheckboxText1, answerCheckboxText2, answerCheckboxText3, answerCheckboxText4, answerCheckbox1Marks, answerCheckbox2Marks, answerCheckbox3Marks, answerCheckbox4Marks, answerRadio1, answerRadio2, answerRadio3, answerRadio4, answerRadioText1, answerRadioText2, answerRadioText3, answerRadioText4, answerRadio1Marks, answerRadio2Marks, answerRadio3Marks, answerRadio4Marks, contentDivID) {
        let txt = "";
        txt = txt + "<div id=question" + questionno + " data-value=" + questionno + ">";
        txt = txt + "<div class='card mb-2'>";
        txt = txt + "<div class='card-body'>";
        txt = txt + "<div class='d-flex justify-content-between'>";
        txt = txt + "<div>";
        txt = txt + "<h6 id='lblQuestionNo'>QUESTION</h6>";
        txt = txt + "</div>";
        txt = txt + "<div>";
        txt = txt + "<input type='button' id='btnRemove' class='btn btn-sm btn-danger' value='Remove' data-value=" + questionno + ">";
        txt = txt + "</div>";
        txt = txt + "</div>";
        txt = txt + "<hr/>";
        txt = txt + "<div class='row mb-2'>";
        txt = txt + "<div class='col-md-2'><label>Type</label></div>";
        txt = txt + "<div class='col-md-10'>";
        txt = txt + "<select id='ddlQuestionType' class='form-select form-select-sm QuestionType' data-value=" + questionno + "></select>";
        txt = txt + "</div>";
        txt = txt + "</div>";

        txt = txt + "<div class='row mb-2'>";
        txt = txt + "<div class='col-md-2'><label>Question</label></div>";
        txt = txt + "<div class='col-md-10'><input type='text' id='txtQuestionText' class='form-control form-control-sm'/>";
        
        txt = txt + "</div>";
        txt = txt + "</div>";

        txt = txt + "<div class='row mb-2'>";
        txt = txt + "<div class='col-md-2'><label>Description</label></div>";
        txt = txt + "<div class='col-md-10'><input type='text' id='txtQuestionDescription' class='form-control form-control-sm'/>";
        
        txt = txt + "</div>";
        txt = txt + "</div>";

        txt = txt + "<h6 id='lblAnswerNo'>ANSWER</h6>";
        txt = txt + "<hr/>";
        txt = txt + "<div id='answer" + questionno + "'>";
        txt = txt + "<div class='row mb-2'>";
        txt = txt + "<div class='col-md-2'><label>Type</label></div>";
        txt = txt + "<div class='col-md-10'>";
        txt = txt + "<select id='ddlAnswerType' class='form-select form-select-sm AnswerType' data-value=" + questionno + "></select>";
        txt = txt + "<div id='answertype" + questionno + "'>";
        txt = txt + "</div>";
        txt = txt + "</div>";
        txt = txt + "</div>";
        txt = txt + "</div>";
        txt = txt + "</div>";
        txt = txt + "</div>";
        txt = txt + "</div>";
        $("#QuestionContainer").append(txt);

        //console.log($("#" + contentDivID).find("#txtQuestionText"));
        $("#" + contentDivID).find("#txtQuestionText").val(questionText);
        $("#" + contentDivID).find("#txtQuestionDescription").val(questionDesc);

        // Question Type
        let url = "QuestionType";
        $.get(url, function (data) {
            $("#question" + questionno + " .QuestionType").empty();
            $("#question" + questionno + " .QuestionType").append("<option value=''>Select</option>")
            data.map(function (x) {
                if (x.name == questionType) {
                    $("#question" + questionno + " .QuestionType").append("<option value=" + x.idType + " selected>" + x.name + "</option>");
                }
                $("#question" + questionno + " .QuestionType").append("<option value=" + x.idType + ">" + x.name + "</option>");
            });
        });

        // Answer Type
        url = "AnswerType";
        let txt1 = "";
        $.get(url, function (data) {
            $("#question" + questionno + " .AnswerType").empty();
            $("#question" + questionno + " .AnswerType").append("<option value=''>Select</option>")
            data.map(function (x) {
                if (x.name == answerType) {
                    $("#question" + questionno + " .AnswerType").append("<option value=" + x.idType + " selected>" + x.name + "</option>");
                    let value = $("#question" + questionno + " .AnswerType").find('option:selected').text();
                    //console.log(value);
                    let idno = $("#question" + questionno + " .AnswerType").attr("data-value");

                    // Answer Type append
                    if (value == 'SHORT ANSWER') {
                        txt1 = txt1 + "<div class='d-flex align-items-center mt-3 '>";
                        txt1 = txt1 + "<input type='text' id='txtAnswer' class='form-control form-control-sm mb-2 mt-2'><input type='number' id='txtmarks1' class='form-control form-control-sm w-25 ms-2' placeholder='Marks'>";
                        txt1 = txt1 + "</div>";
                    }
                    else if (value == 'PARAGRAPH') {
                        txt1 = txt1 + "<div class='d-flex align-items-center mt-3 '>";
                        txt1 = txt1 + "<textarea id='txtParagraph' class='form-control form-control-sm mb-2 mt-2'></textarea><input type='number' id='txtmarks1' class='form-control form-control-sm w-25 ms-2' placeholder='Marks'>";
                        txt1 = txt1 + "</div>";
                    }
                    else if (value == 'CHECKBOX') {
                        txt1 = txt1 + "<div class='d-flex mt-3 '>";
                        txt1 = txt1 + "<input type='checkbox' id='chk1' class='me-2'><input type='text' id='txt1' class='form-control form-control-sm w-50' placeholder='Caption'><input type='number' id='txtmarks1' class='form-control form-control-sm w-25 ms-2' placeholder='Marks'>";
                        txt1 = txt1 + "</div>";
                        txt1 = txt1 + "<div class='d-flex mt-3 '>";
                        txt1 = txt1 + "<input type='checkbox' id='chk2' class='me-2'><input type='text' id='txt2' class='form-control form-control-sm w-50' placeholder='Caption'><input type='number' id='txtmarks2' class='form-control form-control-sm w-25 ms-2' placeholder='Marks'>";
                        txt1 = txt1 + "</div>";
                        txt1 = txt1 + "<div class='d-flex mt-3 '>";
                        txt1 = txt1 + "<input type='checkbox' id='chk3' class='me-2'><input type='text' id='txt3' class='form-control form-control-sm w-50' placeholder='Caption'><input type='number' id='txtmarks3' class='form-control form-control-sm w-25 ms-2' placeholder='Marks'>";
                        txt1 = txt1 + "</div>";
                        txt1 = txt1 + "<div class='d-flex mt-3 '>";
                        txt1 = txt1 + "<input type='checkbox' id='chk4' class='me-2'><input type='text' id='txt4' class='form-control form-control-sm w-50' placeholder='Caption'><input type='number' id='txtmarks4' class='form-control form-control-sm w-25 ms-2' placeholder='Marks'>";
                        txt1 = txt1 + "</div>";
                    }
                    else if (value == 'OPTION') {
                        txt1 = txt1 + "<div class='d-flex mt-3 '>";
                        txt1 = txt1 + "<input type='radio' id='opt1' class='me-2'><input type='text' id='txt1' class='form-control form-control-sm w-50' placeholder='Caption'><input type='number' id='txtmarks1' class='form-control form-control-sm w-25 ms-2' placeholder='Marks'>";
                        txt1 = txt1 + "</div>";
                        txt1 = txt1 + "<div class='d-flex mt-3 '>";
                        txt1 = txt1 + "<input type='radio' id='opt2' class='me-2'><input type='text' id='txt2' class='form-control form-control-sm w-50' placeholder='Caption'><input type='number' id='txtmarks2' class='form-control form-control-sm w-25 ms-2' placeholder='Marks'>";
                        txt1 = txt1 + "</div>";
                        txt1 = txt1 + "<div class='d-flex mt-3 '>";
                        txt1 = txt1 + "<input type='radio' id='opt3' class='me-2'><input type='text' id='txt3' class='form-control form-control-sm w-50' placeholder='Caption'><input type='number' id='txtmarks3' class='form-control form-control-sm w-25 ms-2' placeholder='Marks'>";
                        txt1 = txt1 + "</div>";
                        txt1 = txt1 + "<div class='d-flex mt-3 '>";
                        txt1 = txt1 + "<input type='radio' id='opt4' class='me-2'><input type='text' id='txt4' class='form-control form-control-sm w-50' placeholder='Caption'><input type='number' id='txtmarks4' class='form-control form-control-sm w-25 ms-2' placeholder='Marks'>";
                        txt1 = txt1 + "</div>";
                    }

                    $("#QuestionContainer #answertype" + idno).empty();
                    $("#QuestionContainer #answertype" + idno).append(txt1);

                    $("#" + contentDivID).find("#txtAnswer ~ #txtmarks1").val(answerTextMarks);
                    $("#" + contentDivID).find("#txtParagraph ~ #txtmarks1").val(answerTextAreaMarks);

                    $("#" + contentDivID).find("#opt1 ~ #txt1").val(answerRadioText1);
                    $("#" + contentDivID).find("#opt2 ~ #txt2").val(answerRadioText2);
                    $("#" + contentDivID).find("#opt3 ~ #txt3").val(answerRadioText3);
                    $("#" + contentDivID).find("#opt4 ~ #txt4").val(answerRadioText4);
                    $("#" + contentDivID).find("#opt1 ~ #txtmarks1").val(answerRadio1Marks);
                    $("#" + contentDivID).find("#opt2 ~ #txtmarks2").val(answerRadio2Marks);
                    $("#" + contentDivID).find("#opt3 ~ #txtmarks3").val(answerRadio3Marks);
                    $("#" + contentDivID).find("#opt4 ~ #txtmarks4").val(answerRadio4Marks);

                    $("#" + contentDivID).find("#chk1 ~ #txt1").val(answerCheckboxText1);
                    $("#" + contentDivID).find("#chk2 ~ #txt2").val(answerCheckboxText2);
                    $("#" + contentDivID).find("#chk3 ~ #txt3").val(answerCheckboxText3);
                    $("#" + contentDivID).find("#chk4 ~ #txt4").val(answerCheckboxText4);
                    $("#" + contentDivID).find("#chk1 ~ #txtmarks1").val(answerCheckbox1Marks);
                    $("#" + contentDivID).find("#chk2 ~ #txtmarks2").val(answerCheckbox2Marks);
                    $("#" + contentDivID).find("#chk3 ~ #txtmarks3").val(answerCheckbox3Marks);
                    $("#" + contentDivID).find("#chk4 ~ #txtmarks4").val(answerCheckbox4Marks);
                }
                $("#question" + questionno + " .AnswerType").append("<option value=" + x.idType + ">" + x.name + "</option>");
            });
        });
    }

    //Survey Add Question
    $("#btnAddQuestion").on('click', function () {
        if ($('#QuestionContainer').is(':empty')) {
            AddQuestion(questionno);
            questionno = questionno + 1;
        }
        else {
            let questionDiv = $("#QuestionContainer").children().last().attr('id');
            var questionDivCount = questionDiv.slice(-1);
            console.log(questionDivCount);
            questionno = parseInt(questionDivCount) + 1;
            AddQuestion(questionno);
            questionno = questionno + 1;
        }
        let div = document.getElementById("ModalSurveyDetail").getElementsByClassName("modal-body")[0];
        div.scrollTop = div.scrollHeight;
    });
    $("#QuestionContainer").on('click', '#btnRemove', function () {
        let idQuestion = $(this).attr("data-value");
        $("#question" + idQuestion).remove();
        questionno = questionno - 1;
    });
    $("#QuestionContainer").on('change', '.AnswerType', function () {
        let idno = $(this).attr("data-value");
        let value = $(this).find('option:selected').text();
        let txt = "";

        // Answer Type
        if (value == 'SHORT ANSWER') {
            txt = txt + "<div class='d-flex align-items-center mt-3 '>";
            txt = txt + "<input type='text' id='txtAnswer' class='form-control form-control-sm mb-2 mt-2'><input type='number' id='txtmarks1' class='form-control form-control-sm w-25 ms-2' placeholder='Marks'>";
            txt = txt + "</div>";
        }
        else if (value == 'PARAGRAPH') {
            txt = txt + "<div class='d-flex align-items-center mt-3 '>";
            txt = txt + "<textarea id='txtParagraph' class='form-control form-control-sm mb-2 mt-2'></textarea><input type='number' id='txtmarks1' class='form-control form-control-sm w-25 ms-2' placeholder='Marks'>";
            txt = txt + "</div>";
        }
        else if (value == 'CHECKBOX') {
            txt = txt + "<div class='d-flex mt-3 '>";
            txt = txt + "<input type='checkbox' id='chk1' class='me-2'><input type='text' id='txt1' class='form-control form-control-sm w-50' placeholder='Caption'><input type='number' id='txtmarks1' class='form-control form-control-sm w-25 ms-2' placeholder='Marks'>";
            txt = txt + "</div>";
            txt = txt + "<div class='d-flex mt-3 '>";
            txt = txt + "<input type='checkbox' id='chk2' class='me-2'><input type='text' id='txt2' class='form-control form-control-sm w-50' placeholder='Caption'><input type='number' id='txtmarks2' class='form-control form-control-sm w-25 ms-2' placeholder='Marks'>";
            txt = txt + "</div>";
            txt = txt + "<div class='d-flex mt-3 '>";
            txt = txt + "<input type='checkbox' id='chk3' class='me-2'><input type='text' id='txt3' class='form-control form-control-sm w-50' placeholder='Caption'><input type='number' id='txtmarks3' class='form-control form-control-sm w-25 ms-2' placeholder='Marks'>";
            txt = txt + "</div>";
            txt = txt + "<div class='d-flex mt-3 '>";
            txt = txt + "<input type='checkbox' id='chk4' class='me-2'><input type='text' id='txt4' class='form-control form-control-sm w-50' placeholder='Caption'><input type='number' id='txtmarks4' class='form-control form-control-sm w-25 ms-2' placeholder='Marks'>";
            txt = txt + "</div>";
        }
        else if (value == 'OPTION') {
            txt = txt + "<div class='d-flex mt-3 '>";
            txt = txt + "<input type='radio' id='opt1' class='me-2'><input type='text' id='txt1' class='form-control form-control-sm w-50' placeholder='Caption'><input type='number' id='txtmarks1' class='form-control form-control-sm w-25 ms-2' placeholder='Marks'>";
            txt = txt + "</div>";
            txt = txt + "<div class='d-flex mt-3 '>";
            txt = txt + "<input type='radio' id='opt2' class='me-2'><input type='text' id='txt2' class='form-control form-control-sm w-50' placeholder='Caption'><input type='number' id='txtmarks2' class='form-control form-control-sm w-25 ms-2' placeholder='Marks'>";
            txt = txt + "</div>";
            txt = txt + "<div class='d-flex mt-3 '>";
            txt = txt + "<input type='radio' id='opt3' class='me-2'><input type='text' id='txt3' class='form-control form-control-sm w-50' placeholder='Caption'><input type='number' id='txtmarks3' class='form-control form-control-sm w-25 ms-2' placeholder='Marks'>";
            txt = txt + "</div>";
            txt = txt + "<div class='d-flex mt-3 '>";
            txt = txt + "<input type='radio' id='opt4' class='me-2'><input type='text' id='txt4' class='form-control form-control-sm w-50' placeholder='Caption'><input type='number' id='txtmarks4' class='form-control form-control-sm w-25 ms-2' placeholder='Marks'>";
            txt = txt + "</div>";
        }

        $("#QuestionContainer #answertype" + idno).empty();
        $("#QuestionContainer #answertype" + idno).append(txt);
    });
    function AddQuestion(questionno) {
        let txt = "";
        txt = txt + "<div id=question" + questionno + " data-value=" + questionno + ">";
        txt = txt + "<div class='card mb-2'>";
        txt = txt + "<div class='card-body'>";
        txt = txt + "<div class='d-flex justify-content-between'>";
        txt = txt + "<div>";
        txt = txt + "<h6 id='lblQuestionNo'>QUESTION</h6>";
        txt = txt + "</div>";
        txt = txt + "<div>";
        txt = txt + "<input type='button' id='btnRemove' class='btn btn-sm btn-danger' value='Remove' data-value=" + questionno + ">";
        txt = txt + "</div>";
        txt = txt + "</div>";
        txt = txt + "<hr/>";
        txt = txt + "<div class='row mb-2'>";
        txt = txt + "<div class='col-md-2'><label>Type</label></div>";
        txt = txt + "<div class='col-md-10'>";
        txt = txt + "<select id='ddlQuestionType' class='form-select form-select-sm QuestionType' data-value=" + questionno + "></select>";
        txt = txt + "</div>";
        txt = txt + "</div>";

        txt = txt + "<div class='row mb-2'>";
        txt = txt + "<div class='col-md-2'><label>Question</label></div>";
        txt = txt + "<div class='col-md-10'><input type='text' id='txtQuestionText' class='form-control form-control-sm'/>";
        txt = txt + "</div>";
        txt = txt + "</div>";

        txt = txt + "<div class='row mb-2'>";
        txt = txt + "<div class='col-md-2'><label>Description</label></div>";
        txt = txt + "<div class='col-md-10'><input type='text' id='txtQuestionDescription' class='form-control form-control-sm'/>";
        txt = txt + "</div>";
        txt = txt + "</div>";

        txt = txt + "<h6 id='lblAnswerNo'>ANSWER</h6>";
        txt = txt + "<hr/>";
        txt = txt + "<div id='answer" + questionno + "'>";
        txt = txt + "<div class='row mb-2'>";
        txt = txt + "<div class='col-md-2'><label>Type</label></div>";
        txt = txt + "<div class='col-md-10'>";
        txt = txt + "<select id='ddlAnswerType' class='form-select form-select-sm AnswerType' data-value=" + questionno + "></select>";
        txt = txt + "<div id='answertype" + questionno + "'>";
        txt = txt + "</div>";
        txt = txt + "</div>";
        txt = txt + "</div>";
        txt = txt + "</div>";
        txt = txt + "</div>";
        txt = txt + "</div>";
        txt = txt + "</div>";
        $("#QuestionContainer").append(txt);

        // Question Type
        let url = "QuestionType";
        $.get(url, function (data) {
            $("#question" + questionno + " .QuestionType").empty();
            $("#question" + questionno + " .QuestionType").append("<option value=''>Select</option>")
            data.map(function (x) {
                $("#question" + questionno + " .QuestionType").append("<option value=" + x.idType + ">" + x.name + "</option>");
            });
        });

        // Answer Type
        url = "AnswerType";
        $.get(url, function (data) {
            $("#question" + questionno + " .AnswerType").empty();
            $("#question" + questionno + " .AnswerType").append("<option value=''>Select</option>")
            data.map(function (x) {
                $("#question" + questionno + " .AnswerType").append("<option value=" + x.idType + ">" + x.name + "</option>");
            });
        });



    }
    // Survey Detail Save
    $("#btnSaveDetail").on("click", function () {
        let url = "SaveSurveyDetail";
        let questionDiv = $("#QuestionContainer").children().last().attr('id');
        var questionDivCount = questionDiv.slice(-1);
        questionno = parseInt(questionDivCount);
        //console.log(questionno);
        if (Detailvalidation() == true) {
            let param = [];

            let answertype = '';
            let questiontype = '';
            let anstext = false;
            let anstextmarks = 0;
            let anstextarea = false;
            let anstextareamarks = 0;

            let boolanschk1 = false;
            let boolanschk2 = false;
            let boolanschk3 = false;
            let boolanschk4 = false;

            let boolansradio1 = false;
            let boolansradio2 = false;
            let boolansradio3 = false;
            let boolansradio4 = false;

            let anschktext1 = "";
            let anschktext2 = "";
            let anschktext3 = "";
            let anschktext4 = "";
            let anschktext1marks = 0;
            let anschktext2marks = 0;
            let anschktext3marks = 0;
            let anschktext4marks = 0;
            let anschkmarks = 0;

            let ansradiotext1 = "";
            let ansradiotext2 = "";
            let ansradiotext3 = "";
            let ansradiotext4 = "";
            let ansradiotext1marks = 0;
            let ansradiotext2marks = 0;
            let ansradiotext3marks = 0;
            let ansradiotext4marks = 0;
            let ansradiomarks = 0;

            let totalmarks = 0;
            for (let i = 1; i <= questionno; i++) {
                let divQ = "#question" + i;
                let divA = "#answer" + i;
                questiontype = $(divQ).find("#ddlQuestionType option:selected").text();
                //console.log(questiontype);
                answertype = $(divA).find("#ddlAnswerType option:selected").text();
                if (answertype == 'SHORT ANSWER') {
                    anstext = true;
                    anstextmarks = parseInt($("#answertype" + i).find("#txtmarks1").val());
                    totalmarks += anstextmarks;
                }
                else if (answertype == 'PARAGRAPH') {
                    anstextarea = true;
                    anstextareamarks = parseInt($("#answertype" + i).find("#txtmarks1").val());
                    totalmarks += anstextareamarks;
                }
                else if (answertype == 'CHECKBOX') {
                    anschktext1 = $("#answertype" + i).find("#txt1").val();
                    anschktext2 = $("#answertype" + i).find("#txt2").val();
                    anschktext3 = $("#answertype" + i).find("#txt3").val();
                    anschktext4 = $("#answertype" + i).find("#txt4").val();
                    anschktext1marks = parseInt($("#answertype" + i).find("#txtmarks1").val());
                    anschktext2marks = parseInt($("#answertype" + i).find("#txtmarks2").val());
                    anschktext3marks = parseInt($("#answertype" + i).find("#txtmarks3").val());
                    anschktext4marks = parseInt($("#answertype" + i).find("#txtmarks4").val());
                    boolanschk1 = anschktext1 == "" ? false : true;
                    boolanschk2 = anschktext2 == "" ? false : true;
                    boolanschk3 = anschktext3 == "" ? false : true;
                    boolanschk4 = anschktext4 == "" ? false : true;
                    //checking maximum checkbox marks
                    let chktextmarksarr = [anschktext1marks, anschktext2marks, anschktext3marks, anschktext4marks]; 
                    //anschkmarks = Math.max.apply(Math, chktextmarksarr);
                    anschkmarks = chktextmarksarr.reduce((a, b) => a + b, 0);
                    totalmarks += anschkmarks;
                    //console.log(anschkmarks);
                }
                else if (answertype == 'OPTION') {
                    ansradiotext1 = $("#answertype" + i).find("#txt1").val();
                    ansradiotext2 = $("#answertype" + i).find("#txt2").val();
                    ansradiotext3 = $("#answertype" + i).find("#txt3").val();
                    ansradiotext4 = $("#answertype" + i).find("#txt4").val();
                    ansradiotext1marks = parseInt($("#answertype" + i).find("#txtmarks1").val());
                    ansradiotext2marks = parseInt($("#answertype" + i).find("#txtmarks2").val());
                    ansradiotext3marks = parseInt($("#answertype" + i).find("#txtmarks3").val());
                    ansradiotext4marks = parseInt($("#answertype" + i).find("#txtmarks4").val());
                    boolansradio1 = ansradiotext1 == "" ? false : true;
                    boolansradio2 = ansradiotext2 == "" ? false : true;
                    boolansradio3 = ansradiotext3 == "" ? false : true;
                    boolansradio4 = ansradiotext4 == "" ? false : true;
                    //checking maximum radio marks
                    let radiotextmarksarr = [ansradiotext1marks, ansradiotext2marks, ansradiotext3marks, ansradiotext4marks];
                    ansradiomarks = Math.max.apply(Math, radiotextmarksarr);
                    totalmarks += ansradiomarks;
                }
                param.push({
                    "QuestionNo": i,
                    "IDSurvey": $("#hdIDSurveyDetail").val(),
                    "FormTitle": $("#txtTitle").val(),
                    "FormDesc": $("#txtDescription").val(),
                    "Marks": $("#txtMarks").val(),
                    "Time": $("#txtTime").val(),
                    "QuestionType": questiontype,
                    "QuestionText": $(divQ).find("#txtQuestionText").val(),
                    "QuestionDesc": $(divQ).find("#txtQuestionDescription").val(),
                    "AnswerType": answertype,
                    "AnswerText": anstext,
                    "AnswerTextMarks": anstextmarks,
                    "AnswerTextArea": anstextarea,
                    "AnswerTextAreaMarks": anstextareamarks,
                    "AnswerCheckbox1": boolanschk1,
                    "AnswerCheckbox2": boolanschk2,
                    "AnswerCheckbox3": boolanschk3,
                    "AnswerCheckbox4": boolanschk4,
                    "AnswerCheckboxText1": anschktext1,
                    "AnswerCheckboxText2": anschktext2,
                    "AnswerCheckboxText3": anschktext3,
                    "AnswerCheckboxText4": anschktext4,
                    "AnswerCheckbox1Marks": anschktext1marks,
                    "AnswerCheckbox2Marks": anschktext2marks,
                    "AnswerCheckbox3Marks": anschktext3marks,
                    "AnswerCheckbox4Marks": anschktext4marks,
                    "AnswerRadio1": boolansradio1,
                    "AnswerRadio2": boolansradio2,
                    "AnswerRadio3": boolansradio3,
                    "AnswerRadio4": boolansradio4,
                    "AnswerRadioText1": ansradiotext1,
                    "AnswerRadioText2": ansradiotext2,
                    "AnswerRadioText3": ansradiotext3,
                    "AnswerRadioText4": ansradiotext4,
                    "AnswerRadio1Marks": ansradiotext1marks,
                    "AnswerRadio2Marks": ansradiotext2marks,
                    "AnswerRadio3Marks": ansradiotext3marks,
                    "AnswerRadio4Marks": ansradiotext4marks,
                    "EntryUser": $("#hdUser").val()
                });
            }
            console.log(totalmarks);
            let info = { "Questions": param, "IDSurvey": $("#hdIDSurveyDetail").val(), "TotalMarks": totalmarks };
            //console.log(info);

            $.ajax({
                url: url,
                type: "POST",
                data: info,
                success: function (msg) {
                    //alert("Record Successfully Inserted!!");
                    Swal.fire({
                        icon: 'success',
                        title: 'Success',
                        text: 'Data Successfully Inserted!!',
                        //timer: 1500
                    });
                }
            });

            //if (totalmarks != null) {
            //    let info2 = { "IDSurvey": $("#hdIDSurveyDetail").val(), "TotalMarks": totalmarks }
            //    let url2 = "SaveSurveyMarks";
            //    $.ajax({
            //        url: url2,
            //        type: "POST",
            //        data: info2,
            //        success: function (msg) {
            //            alert(msg);
            //            //Swal.fire({
            //            //    icon: 'success',
            //            //    title: 'Success',
            //            //    text: 'Data Successfully Inserted!!',
            //            //    timer: 1500
            //            //});
            //        }
            //    });
            //}
        }
    });
    function Detailvalidation() {
        if ($("#txtTitle").val() == "") {
            alert("Form title is missing....");
            $("#txtTitle").focus();
            return false;
        }
        if ($("#txtDescription").val() == "") {
            alert("Form description is missing....");
            $("#txtDescription").focus();
            return false;
        }
        //if (questionno == 1) {
        //    alert("Question detail not found....");
        //    return false;
        //}
        return true;
    }

    //Share Survey Modal Open
    $("#SurveyContainer").on('click', '.lblShare', function () {
        let idSurvey = $(this).attr("data-value");
        let url = "SurveyDetail";
        let param = { IDSurvey: idSurvey };
        $.get(url, param, function (data) {
            data.map(function (x) {
                $("#hdIDSurveyShare").val(x.idSurvey);
                $("#lblShareSurveyHeader").text(x.code);
                $("#txtSurveyName").text(x.name);
                $("#ModalSurveyShare").modal('show');
            });
        });
    });
    //Share Survey Modal Close
    $("#btnShareClose").on("click", function () {
        $("#ModalSurveyShare").modal('hide');
    });
    //Share Survey
    $("#btnShare").on("click", function () {
        let idSurvey = $("#hdIDSurveyShare").val();
        let arrEmail = $("#txtEmailID").val().split(',');
        arrEmail = arrEmail.map(function (el) {
            return el.trim();
        });
        //console.log(arrEmail);
        let url = "ShareLink";
        let info = {
            mToEmail: arrEmail,
            IDSurvey: idSurvey,
        }
        console.log(info);

        $.ajax({
            url: url,
            type: "POST",
            data: info,
            success: function (msg) {
                //alert(msg);
                if (msg == "") {
                    Swal.fire({
                        icon: 'success',
                        title: 'Success',
                        text: 'Email Successfully Send!!',
                        //timer: 1500
                    });
                    $("#ModalSurveyShare").modal('hide');
                }
                else {
                    Swal.fire({
                        icon: 'error',
                        title: 'Error Occured',
                        text: msg,
                        //timer: 1500
                    });
                }
            }
        });
    });

    //Open Survey Response Page
    $("#SurveyContainer").on('click', '.lblResponse', function () {
        let idSurvey = $(this).attr("data-value");
        let localurl = window.location.search;
        const url = localurl + '/SurveyResponse?id=' + idSurvey;
        window.location.href = url;
    });
});


