using Microsoft.AspNetCore.Mvc;

namespace QuickService.Controllers
{
    public class LoginController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
