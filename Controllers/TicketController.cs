using Microsoft.AspNetCore.Mvc;

namespace QuickService.Controllers
{
    public class TicketController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
