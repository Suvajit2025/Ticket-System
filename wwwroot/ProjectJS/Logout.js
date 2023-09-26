$(function () {
    // Login Button Click 
    $("#btnLogout").click(function () {
        $("#hdEmail").val("");
        $("#hdEmpno").val("");
        $("#hdEmpname").val("");
        $("#lblEmpname").val("");
        $("#lblEmpno").val("");
        location.href = $("#hdURL").val();
        //location.href = "login";
        //if ($("#hdPortal").val() == 10) {
        //    location.href = "https://hrms.mendine.co.in/Account/Login.aspx";
        //    $("#hdPortal").val("");
        //}
        //else if ($("#hdPortal").val() == 11) {
        //    location.href = "https://dpc.mendine.co.in/";
        //    $("#hdPortal").val("");
        //}
        //else if ($("#hdPortal").val() == 13) {
        //    location.href = "https://salesdashboard.mendine.co.in/Account/Login.aspx";
        //    $("#hdPortal").val("");
        //}
        //else if ($("#hdPortal").val() == 23) {
        //    location.href = "https://hrmsdemo.mendine.co.in/Account/Login.aspx";
        //    $("#hdPortal").val("");
        //}
        //else {
        //    location.href = "login";
        //}
    });
});