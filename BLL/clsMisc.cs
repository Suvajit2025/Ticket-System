using QuickDesk.Models;
using System.Data;
using Common.Utility;
using System.Collections.Generic;

namespace QuickDesk.BLL
{
    public class clsMisc
    {
        public static List<clsMiscInfo> Misc_List(string connection, string type,string CompanyId)
        {
            List < clsMiscInfo > mList = new List<clsMiscInfo> ();
            DataTable dt = clsDatabase.fnDataTable(connection, "PRC_Ticket_Misc_List", type, CompanyId);
            foreach(DataRow dr in dt.Rows)
            {
                clsMiscInfo obj= new clsMiscInfo ();
                obj.IDMisc = clsHelper.fnConvert2Long(dr["IDMisc"]);
                obj.Name = (string)dr["Name"];
                mList.Add(obj);
            }
            return mList;
        }
        public static List<clsPortalInfo> Portal_Type_List(String Con)
        {
            List<clsPortalInfo> mlist = new List<clsPortalInfo>();
            DataTable DT = clsDatabase.fnDataTable(Con, "PRC_Ticket_Portal_List", "WEBAPP");
            foreach (DataRow dr in DT.Rows)
            {
                clsPortalInfo obj = new clsPortalInfo();
                obj.IDPortal = clsHelper.fnConvert2Long(dr["IDPortal"]);
                obj.Name = (String)dr["Name"];
                obj.URL = (String)dr["Link"];
                mlist.Add(obj);
            }
            return mlist;
        }
    }
}
