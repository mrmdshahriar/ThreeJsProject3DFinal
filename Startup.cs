using Microsoft.Owin;
using Owin;

[assembly: OwinStartupAttribute(typeof(ThreeJsProject3D.Startup))]
namespace ThreeJsProject3D
{
    public partial class Startup
    {
        public void Configuration(IAppBuilder app)
        {
            ConfigureAuth(app);
        }
    }
}
