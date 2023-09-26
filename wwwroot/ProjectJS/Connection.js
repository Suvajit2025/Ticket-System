$(function () {
    // application list
    url = "api/ticket/Loginapplicationlist";
    $.get(url, function (data) {
        //console.log(data);
        $("#ddlApplication").empty();
        $("#ddlApplication").append("<option value='0'>Select an Application to Log in</option>");
        data.map(function (x) {
            console.log(x);
            $("#ddlApplication").append("<option value=" + x.idPortal + " data-link='" + x.url +"'>" + x.name + "</option>");
        });
    });

    $("#btnLoginWithApplication").on("click", function () {
        location.href = $("#ddlApplication option:selected").attr("data-link")
        //let portalName = $("#ddlApplication option:selected").text();
    })
})