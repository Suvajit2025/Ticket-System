using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using QuickDesk.BLL;

namespace QuickDesk.Controllers
{
    public class ConnectionController : Controller
    {
        private readonly IConfiguration configuration;
        private IHostEnvironment environment;
        public ConnectionController(IConfiguration _configuration, IHostEnvironment _environment)
        {
            configuration = _configuration;
            environment = _environment;
        }
        public IActionResult Index()
        {
            if (!String.IsNullOrEmpty(HttpContext.Request.Query["Email"]) && !String.IsNullOrEmpty(HttpContext.Request.Query["Empno"])
                && !String.IsNullOrEmpty(HttpContext.Request.Query["Empname"]) && !String.IsNullOrEmpty(HttpContext.Request.Query["Portal"])
                && !String.IsNullOrEmpty(HttpContext.Request.Query["PortalURL"])
                && !String.IsNullOrEmpty(HttpContext.Request.Query["IssueType"]))
            {
                HttpContext.Session.SetString("Email", HttpContext.Request.Query["Email"]);
                HttpContext.Session.SetString("Empno", HttpContext.Request.Query["Empno"]);
                HttpContext.Session.SetString("Empname", HttpContext.Request.Query["Empname"]);
                HttpContext.Session.SetString("Portal", HttpContext.Request.Query["Portal"]);
                HttpContext.Session.SetString("PortalURL", HttpContext.Request.Query["PortalURL"]);
                HttpContext.Session.SetString("IssueType", HttpContext.Request.Query["IssueType"]);
                HttpContext.Session.SetString("CompanyID", HttpContext.Request.Query["IssueType"]);
                return RedirectToAction("Index", "Dashboard");
            }
            else
            {
                // Use hardcoded fallback values Admin
                HttpContext.Session.SetString("Email", "mis@mendine.in");
                HttpContext.Session.SetString("Empno", "100965");
                HttpContext.Session.SetString("Empname", "DEMO ADMIN");
                HttpContext.Session.SetString("Portal", "10");
                HttpContext.Session.SetString("PortalURL", "https://hr.example.com");
                HttpContext.Session.SetString("IssueType", "");
                HttpContext.Session.SetString("CompanyID", "1");
                return RedirectToAction("Index", "Dashboard");
                // Use hardcoded fallback values Admin
                //HttpContext.Session.SetString("Email", "accounts@jiyaexim.com");
                //HttpContext.Session.SetString("Empno", "100968");
                //HttpContext.Session.SetString("Empname", "BIPRO DAS");
                //HttpContext.Session.SetString("Portal", "10");
                //HttpContext.Session.SetString("PortalURL", "https://hr.example.com");
                //HttpContext.Session.SetString("IssueType", "");
                //HttpContext.Session.SetString("CompanyID", "55");
                //return RedirectToAction("Index", "Dashboard");

                //HttpContext.Session.SetString("Email", "asrafulbims3184@gmail.com");
                //HttpContext.Session.SetString("Empno", "100967");
                //HttpContext.Session.SetString("Empname", "SK. ASRAFUL");
                //HttpContext.Session.SetString("Portal", "10");
                //HttpContext.Session.SetString("PortalURL", "https://hr.example.com");
                //HttpContext.Session.SetString("IssueType", "");
                //HttpContext.Session.SetString("CompanyID", "51");
                //return RedirectToAction("Index", "Dashboard");
            }

            return View();
        }
        [HttpGet]
        [Route("api/ticket/Loginapplicationlist")]
        public JsonResult Ticket_Application()
        {
            var conn = this.configuration.GetConnectionString("QuickDeskAdmin");
            var result = clsMisc.Portal_Type_List(conn);
            return new JsonResult(result);
        }
    }
}
