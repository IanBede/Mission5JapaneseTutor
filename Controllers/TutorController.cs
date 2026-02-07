using Microsoft.AspNetCore.Mvc;

namespace Mission5JapaneseTutor.Controllers
{
    public class TutorController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
