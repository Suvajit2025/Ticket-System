using QuickDesk.Models;
using System.Data;
using Common.Utility;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore.Metadata.Conventions;

namespace QuickDesk.BLL
{
    public class clsTicket
    {
        public static String Ticket_NO(string connection, string CompanyId)
        {
            clsTicketInfo obj = new clsTicketInfo();
            DataTable dt = clsDatabase.fnDataTable(connection, "PRC_Ticket_NO",CompanyId);
            if (dt.Rows.Count > 0 )
            {
                obj.TicketNo = (string)dt.Rows[0]["NO"];
                obj.AutoNo = (long)dt.Rows[0]["AutoNo"];
            }
            return obj.TicketNo.ToString();
        }
        public static List<clsTicketInfo> Ticket_List(string connection, string username,string CompanyId )
        {
            List<clsTicketInfo> mList = new List<clsTicketInfo>();
            DataTable dt = clsDatabase.fnDataTable(connection, "PRC_Ticket_List", username, CompanyId);
            foreach(DataRow dr in dt.Rows)
            {
                clsTicketInfo obj = new clsTicketInfo();
                obj.IDTicket = (long)dr["IDTicket"];
                obj.TicketNo= (string )dr["TicketNo"];
                obj.RaisedBy = (string)dr["Raisedby"];
                obj.RaisedDate = (string)dr["RaisedDate"];
                obj.Application.Name = (string)dr["Application"];
                obj.Category.Name = (string)dr["Category"];
                obj.Priority.Name = (string)dr["Priority"];
                obj.Status.Name = (string)dr["Status"];
                obj.IssueDesc= (string)dr["IssueDesc"];
                obj.PicturePath = (string)dr["picturepath"];
                mList.Add(obj);
            }
            return mList;
        }
        public static List<clsTicketInfo> Ticket_List_All(string connection,string CompanyId)
        {
            List<clsTicketInfo> mList = new List<clsTicketInfo>();
            DataTable dt = clsDatabase.fnDataTable(connection, "PRC_Ticket_All", CompanyId);
            foreach(DataRow dr in dt.Rows)
            {
                clsTicketInfo obj = new clsTicketInfo();
                obj.IDTicket = (long)dr["IDTicket"];
                obj.TicketNo= (string )dr["TicketNo"];
                obj.RaisedBy = (string)dr["Raisedby"];
                obj.RaisedDate = (string)dr["RaisedDate"];
                obj.Application.Name = (string)dr["Application"];
                obj.Category.Name = (string)dr["Category"];
                obj.Priority.Name = (string)dr["Priority"];
                obj.Status.Name = (string)dr["Status"];
                obj.IssueDesc= (string)dr["IssueDesc"];
                obj.PicturePath = (string)dr["picturepath"];
                mList.Add(obj);
            }
            return mList;
        }
        public static List<clsTicketInfo> Ticket_List_Dev_Dashboard(string connection)
        {
            List<clsTicketInfo> mList = new List<clsTicketInfo>();
            DataTable dt = clsDatabase.fnDataTable(connection, "PRC_Ticket_List_ForDev");
            foreach(DataRow dr in dt.Rows)
            {
                clsTicketInfo obj = new clsTicketInfo();
                obj.IDTicket = (long)dr["IDTicket"];
                obj.TicketNo= (string )dr["TicketNo"];
                obj.RaisedBy = (string)dr["Raisedby"];
                obj.RaisedDate = (string)dr["RaisedDate"];
                obj.Application.Name = (string)dr["Application"];
                obj.Category.Name = (string)dr["Category"];
                obj.Priority.Name = (string)dr["Priority"];
                obj.Status.Name = (string)dr["Status"];
                obj.IssueDesc= (string)dr["IssueDesc"];
                obj.PicturePath = (string)dr["picturepath"];
                mList.Add(obj);
            }
            return mList;
        }
        public static String Ticket_Save(string connection, clsTicketInfo info,string CompanyId)
        {
            return clsDatabase.fnDBOperation(connection, "PRC_Ticket_Save",
                                            info.IDTicket, info.TicketNo, info.RaisedBy,
                                            info.Application.IDMisc,info.Priority.IDMisc, 
                                            info.Category.IDMisc,info.Status.IDMisc,info.IssueDesc, info.PicturePath, info.Remarks.Remarks,CompanyId);
            
        }
        public static List<clsTicketDashInfo> Ticket_Dashboard_List(string connection, string username)
        {
            List<clsTicketDashInfo> mList = new List<clsTicketDashInfo>();
            DataTable dt = clsDatabase.fnDataTable(connection, "PRC_Ticket_List_Dashboard", username);
            foreach (DataRow dr in dt.Rows)
            {
                clsTicketDashInfo obj = new clsTicketDashInfo();
                obj.IDTicket = (long)dr["IDTicket"];
                obj.TicketNo = (string)dr["TicketNo"];
                obj.Admin_User.Name = (string)dr["Admin_User"];
                obj.RaisedDate = (string)dr["RaisedDate"];
                obj.Application.Name = (string)dr["Application"];
                obj.Category.Name = (string)dr["Category"];
                obj.Priority.Name = (string)dr["Priority"];
                obj.Status.Name = (string)dr["Status"];
                obj.IssueDesc = (string)dr["IssueDesc"];
                obj.PicturePath = (string)dr["picturepath"];
                mList.Add(obj);
            }
            return mList;
        }
        public static List<clsStatusRemarksInfo> Ticket_Status_Remarks(string connection)
        {
            List<clsStatusRemarksInfo> mList = new List<clsStatusRemarksInfo>();
            DataTable dt = clsDatabase.fnDataTable(connection, "PRC_Ticket_Status_Remark");
            foreach (DataRow dr in dt.Rows)
            {
                clsStatusRemarksInfo obj = new clsStatusRemarksInfo();
                obj.IDTicket = (long)dr["IDTicket"];
                obj.StatusValue = (long)dr["IDTicket"];
                obj.StatusName = (string)dr["Name"];
                obj.Remarks = (string)dr["Remarks"];
                obj.ChangedBy = (string)dr["ChangedBy"];
                mList.Add(obj);
            }
            return mList;
        }
        public static List<clsTicketApplicationCategoryMap> Ticket_Application_Category_Map(string connection,string CompanyId)
        {
            List<clsTicketApplicationCategoryMap> mlist = new List<clsTicketApplicationCategoryMap>();
            DataTable dt = clsDatabase.fnDataTable(connection, "PRC_Application_Category_Map", CompanyId);
            foreach (DataRow dr in dt.Rows)
            {
                clsTicketApplicationCategoryMap obj = new clsTicketApplicationCategoryMap();
                //obj.IDAppCatMapping = (long)dr["IDAppCatMapping"];
                obj.IDApp = (long)dr["IDApp"];
                obj.Application = (string)dr["Application"];
                obj.IDCat = (long)dr["IDCat"];
                obj.Category = (string)dr["Category"];
                mlist.Add(obj);
            }
            return mlist;
        }
        public static List<clsTempTicketRecentActivities> Ticket_Recent_Activities(string connection,string CompanyId)
        {
            List<clsTempTicketRecentActivities> mlist = new List<clsTempTicketRecentActivities>();
            DataTable dt = clsDatabase.fnDataTable(connection, "PRC_Ticket_Recent_Changes", CompanyId);
            foreach (DataRow dr in dt.Rows)
            {
                clsTempTicketRecentActivities obj = new clsTempTicketRecentActivities();
                obj.IDTicket = (long)dr["IDTicket"];
                obj.TicketNo = (string)dr["TicketNo"];
                obj.IssueDesc = (string)dr["IssueDesc"];
                obj.Application = (string)dr["Application"];
                obj.RaisedBy = (string)dr["RaisedBy"];
                obj.RaisedDate = (string)dr["RaisedDate"];
                obj.Priority = (string)dr["Priority"];
                obj.Status = (string)dr["Status"];
                obj.ChangedBy = (string)dr["ChangedBy"];
                obj.ChangedDate = (string)dr["ChangedDate"];
                mlist.Add(obj);
            }
            return mlist;
        }
        public static List<clsTempTicketRecentActivities> Ticket_Notification(string connection,string CompanyId)
        {
            List<clsTempTicketRecentActivities> mlist = new List<clsTempTicketRecentActivities>();
            DataTable dt = clsDatabase.fnDataTable(connection, "PRC_Ticket_Notification",CompanyId);
            foreach (DataRow dr in dt.Rows)
            {
                clsTempTicketRecentActivities obj = new clsTempTicketRecentActivities();
                obj.IDTicket = (long)dr["IDTicket"];
                obj.TicketNo = (string)dr["TicketNo"];
                obj.IssueDesc = (string)dr["IssueDesc"];
                obj.Application = (string)dr["Application"];
                obj.RaisedBy = (string)dr["RaisedBy"];
                obj.RaisedDate = (string)dr["RaisedDate"];
                obj.IDAllocatedTo = (string)dr["IDAllocatedTo"];
                obj.AllocatedTo = (string)dr["AllocatedTo"];
                obj.Priority = (string)dr["Priority"];
                obj.Status = (string)dr["Status"];
                obj.ChangedBy = (string)dr["ChangedBy"];
                obj.ChangedDate = (string)dr["ChangedDate"];
                obj.StatusBit = (bool)dr["StatusBit"];
                obj.CommentBit = (bool)dr["CommentBit"];
                obj.ActiveStatusAdm = (bool)dr["ActivityStatusAdm"];
                obj.ActiveStatusUser = (bool)dr["ActivityStatusUser"];
                obj.ActiveStatusDev = (bool)dr["ActivityStatusDev"];
                mlist.Add(obj);
            }
            return mlist;
        }
        public static String Ticket_Notification_Read(string connection, clsTempTicketRecentActivities info, string userType)
        {
            return clsDatabase.fnDBOperation(connection, "PRC_Ticket_Notification_Update",info.IDTicket, userType);
        }
        public static String Ticket_Send_Comment(string connection, clsTicketComment info,string CompanyId)
        {
            return clsDatabase.fnDBOperation(connection, "PRC_Ticket_Save_Comment", info.IDTicket,info.CommentBy,info.Comment,CompanyId);
        }
        public static List<clsTicketComment> Ticket_Show_Comment(string connection,string CompanyId)
        {
            List<clsTicketComment> mlist = new List<clsTicketComment>();
            DataTable dt = clsDatabase.fnDataTable(connection, "PRC_Ticket_Show_Comment", CompanyId);
            foreach (DataRow dr in dt.Rows)
            {
                clsTicketComment obj = new clsTicketComment();
                obj.IDTicket = (long)dr["IDTicket"];
                obj.Comment = (string)dr["Comment"];
                obj.CommentBy = (string)dr["CommentBy"];
                obj.CommentByName = (string)dr["CommentByName"];
                obj.CommentDate = (string)dr["CommentDate"];

                obj.ContentType = (string)dr["ContentType"];
                obj.ImageName = (string)dr["ImageName"];
                obj.ImgData = Convert.ToBase64String((byte[])dr["ImgData"]);
                mlist.Add(obj);
            }
            return mlist;
        }
        public static List<clsTicketUserImage> Ticket_Show_Image(string connection,string CompanyId)
        {
            List<clsTicketUserImage> mlist = new List<clsTicketUserImage>();
            DataTable dt = clsDatabase.fnDataTable(connection, "PRC_Ticket_EmpImage", CompanyId);
            foreach (DataRow dr in dt.Rows)
            {
                clsTicketUserImage obj = new clsTicketUserImage();
                obj.empno = (int)dr["empno"];
                obj.empemail = (string)dr["empemail"];
                obj.ContentType = (string)dr["ContentType"];
                obj.ImageName = (string)dr["ImageName"];
                obj.ImgData = Convert.ToBase64String((byte[])dr["ImgData"]);
                mlist.Add(obj);
            }
            return mlist;
        }
        public static List<object> User_List(string connection, string companyId)
        {
            List<object> selectList = new List<object>();

            DataTable dt = clsDatabase.fnDataTable(connection, "SP_Ticket_User",companyId);

            foreach (DataRow dr in dt.Rows)
            {
                selectList.Add(new
                {
                    value = dr["IDUser"].ToString(),
                    text = dr["Name"].ToString(),
                    data_email = dr["EMAIL"].ToString(),
                    data_companyid = companyId
                });
            }

            return selectList;
        }
        public static String User_Save(string connection, UserSaveModel info)
        {
            return clsDatabase.fnDBOperation(connection, "PRC_SAVE_Ticket_Admin_User",
                                            info.id, info.UserId, info.UserName,
                                            info.UserEmail, info.UserRole,
                                            info.companyid);

        }
        public static List<UserSaveModel> Get_Admin_Users(string connection, string companyId)
        {
            List<UserSaveModel> selectList = new List<UserSaveModel>();

            DataTable dt = clsDatabase.fnDataTable(connection, "PRC_Get_Admin_Users", companyId);

            foreach (DataRow dr in dt.Rows)
            {
                UserSaveModel obj = new UserSaveModel();
                obj.id = (int)dr["Id"];
                obj.UserId = dr["IDUser"].ToString();
                obj.UserName = (string)dr["Name"];
                obj.UserEmail = (string)dr["Email"];
                // 👇 Admin column assumed to be bit/bool or numeric
                bool isAdmin = Convert.ToBoolean(dr["Admin"]);
                obj.UserRole = isAdmin ? "Admin" : "Developer";

                obj.companyid = dr["CompanyId"].ToString();
                selectList.Add(obj);
            }

            return selectList;
        }

        public static String GetCompanyCode(string Connection,string CompanyId)
        {
            return clsDatabase.fnDBOperation(Connection, "PRC_GET_COMPANYCODE", CompanyId);
        }
        public static String UserwiseStatus_Save(string connection, UserSaveModel info)
        {
            return clsDatabase.fnDBOperation(connection, "PRC_SAVE_Ticket_Role_Status_Mapping",
                                            info.id, info.UserId, info.UserName,
                                            info.UserEmail, info.UserRole,
                                            info.companyid);

        }
        public static List<UserSaveModel> Get_status_Settings(string connection, string companyId)
        {
            List<UserSaveModel> selectList = new List<UserSaveModel>();

            DataTable dt = clsDatabase.fnDataTable(connection, "PRC_Get_Ticket_Role_Status_Mapping", companyId);

            foreach (DataRow dr in dt.Rows)
            {
                UserSaveModel obj = new UserSaveModel();
                obj.id = (int)dr["IDStatusRoleMap"];
                obj.UserId = dr["StatusValue"].ToString();
                obj.UserName = (string)dr["Status"];
                obj.UserEmail = (string)dr["Role"];
                obj.UserRole = Convert.ToUInt32(dr["IDRole"]).ToString(); 

                obj.companyid = dr["CompanyId"].ToString();
                selectList.Add(obj);
            }

            return selectList;
        }
    }
}
