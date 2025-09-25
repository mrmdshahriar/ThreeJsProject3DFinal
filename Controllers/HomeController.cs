using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Security.Cryptography;
using System.Web;
using System.Web.Mvc;

namespace ThreeJsProject3D.Controllers
{
    public class HomeController : Controller
    {
        public ActionResult Index()
        {
            return View();
        }

        public class Demo
        {
            public string Blob { get; set; }
        }
   
        public ActionResult Shadow()
        {
            return View();
        }
        public ActionResult Painting()
        {
            return View();
        }
        public ActionResult MeshLine()
        {
            return View();
        }
        public ActionResult PositionDetect()
        {
            return View();
        }
        public ActionResult CanvasMousePainting()
        {
            return View();
        }
        public ActionResult MousePaintingFinal()  
        {
            return View();
        }
        public ActionResult PaintingFinal()  
        {
            return View();
        }
        public ActionResult ScreenRecorder()
        {
            return View();
        }
        public ActionResult MoveSphereAlongCurve()
        {
            return View();
        }
        public ActionResult CurveAndStraightLine()
        {
            return View();
        }
        public ActionResult VertexFaceColoring()
        {
            return View();
        }
        public ActionResult DragableUIElement()
        {
            return View();
        }
        public ActionResult Chess()
        {
            return View();
        }
        public ActionResult ModalPopup()
        {
            return View();
        }
        public ActionResult ChessBoard()
        {
            return View();
        } 
        public ActionResult TransformControls()
        {
            return View();
        }
        public ActionResult ShadowFinal()
        {
            return View();
        }
        public ActionResult SphereDemo()
        {
            return View();
        }
        public ActionResult PositionDemo()
        {
            return View();
        }
        public ActionResult MoveElement()
        {
            return View();
        }
        public ActionResult Waves()
        {
            return View();
        }
        public ActionResult MovingSphereOnCurve()
        {
            return View();
        }
        public ActionResult LatitudeAndLongitudeGlobe()
        {
            return View();
        }
        public ActionResult FileUpload(string name)
        {
            var request = Request;

            using (var ms = new MemoryStream())
            {
                Request.InputStream.CopyTo(ms);

                byte[] fileBytes = ms.ToArray();

                var savePath = Server.MapPath("/UploadFiles/image3.jpg");

                System.IO.File.WriteAllBytes(savePath, fileBytes);
            }

            return Json("Uploaded Successfully", JsonRequestBehavior.AllowGet);
        }

        //public ActionResult GetFile()
        //{
        //    var path = Server.MapPath("~/App_Data/uploaded.bin");

        //    if (!System.IO.File.Exists(path))
        //    {
        //        return HttpNotFound("File not found");
        //    }

        //    byte[] fileBytes = System.IO.File.ReadAllBytes(path);

        //    // Return as downloadable file
        //    return File(fileBytes, "application/octet-stream", "downloaded.bin");
        //}

        //public ActionResult FileUpload(string name, byte[] fileData)
        //{
        //    return Json("Hello " + name, JsonRequestBehavior.AllowGet);
        //}
        public void BlobUpload(HttpPostedFileBase model)
        {
            if (model.ContentLength > 0)
            {
                int fileSize = model.ContentLength;

                var fileName = Path.GetFileName(model.FileName);


                MemoryStream ms = new MemoryStream();
                model.InputStream.CopyTo(ms);
                byte[] bytesData = ms.ToArray();


                //byte[] bytes = new byte[fileSize];
                //model.InputStream.Read(bytes, 0, fileSize);


                string fileLocation = Path.Combine(Server.MapPath("/Models3D"), fileName);

                if (!Directory.Exists(Server.MapPath("/Models3D")))
                    Directory.CreateDirectory(Server.MapPath("/Models3D"));

                model.SaveAs(fileLocation);
            }
        }

        public ActionResult About()
        {
            ViewBag.Message = "Your application description page.";

            return View();
        }

        public ActionResult Contact()
        {
            ViewBag.Message = "Your contact page.";

            return View();
        }
    }
}