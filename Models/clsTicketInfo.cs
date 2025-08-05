namespace QuickDesk.Models
{
    public class clsTicketInfo
    {
        public long IDTicket { get; set; } = 0;
        public string TicketNo { get; set; } = "";
        public string IssueDesc { get; set; } = "";
        public string PicturePath { get; set; } = "";
        public long AutoNo { get; set; } = 0;
        public string RaisedDate { get; set; } = "";
        public string RaisedBy { get; set; } = "";
        public string ClosedDate { get; set; } = "";
        public string ClosedBy { get; set; } = "";
        public int CompanyId { get; set; }=0;
        public clsMiscInfo Category { get; set; } = new clsMiscInfo();
        public clsMiscInfo Priority { get; set; } = new clsMiscInfo();
        public clsMiscInfo Status { get;}= new clsMiscInfo();
        public clsMiscInfo Application { get; set; } = new clsMiscInfo();
        public clsStatusRemarksInfo Remarks { get; set; } = new clsStatusRemarksInfo();

    }
    public class clsTicketDashInfo
    {
        public long IDTicket { get; set; } = 0;
        public string TicketNo { get; set; } = "";
        public string IssueDesc { get; set; } = "";
        public string PicturePath { get; set; } = "";
        public long AutoNo { get; set; } = 0;
        public string RaisedDate { get; set; } = "";
        public clsUserInfo Admin_User { get; set; } = new clsUserInfo();
        public string ClosedDate { get; set; } = "";
        public string ClosedBy { get; set; } = "";
        public clsMiscInfo Category { get; set; } = new clsMiscInfo();
        public clsMiscInfo Priority { get; set; } = new clsMiscInfo();
        public clsMiscInfo Status { get; } = new clsMiscInfo();
        public clsMiscInfo Application { get; set; } = new clsMiscInfo();

    }

    public class clsStatusRemarksInfo
    {
        public long IDTicketStatus { get; set; } = 0;
        public long IDTicket { get; set; } = 0;
        public long StatusValue { get; set; } = 0;
        public string StatusName { get; set; } = "";
        public string Remarks { get; set; } = "";
        public string ChangedBy { get; set; } = "";
        public string ChangeDate { get; set; } = "";
    }
    public class clsTicketApplicationCategoryMap
    {
        public long IDAppCatMapping { get; set; } = 0;
        public long IDApp { get; set; } = 0;
        public string Application { get; set; } = "";
        public long IDCat { get; set; } = 0;
        public string Category { get; set; } = "";
    }
    public class clsTempTicketRecentActivities
    {
        public long IDTicket { get; set; } = 0;
        public string TicketNo { get; set; } = "";
        public string IssueDesc { get; set; } = "";
        public string Application { get; set; } = "";
        public string RaisedBy { get; set; } = "";
        public string RaisedDate { get; set; } = "";
        public string IDAllocatedTo { get; set; } = "";
        public string AllocatedTo { get; set; } = "";
        public string Priority { get; set; } = "";
        public string Status { get; set; } = "";
        public string ChangedBy { get; set; } = "";
        public string ChangedDate { get; set; } = "";
        public bool StatusBit { get; set; } = false;
        public bool CommentBit { get; set; } = false;
        public bool ActiveStatusAdm { get; set; } = false;
        public bool ActiveStatusUser { get; set; } = false;
        public bool ActiveStatusDev { get; set; } = false;
    }
    public class clsTicketComment
    {
        public long IDComment { get; set; } = 0;
        public long IDTicket { get; set; } = 0;
        public string Comment { get; set; } = "";
        public string CommentBy { get; set; } = "";
        public string CommentByName { get; set; } = "";
        public string CommentDate { get; set; } = "";
        public string EntryUser { get; set; } = "";
        public string EntryDate { get; set; } = "";

        public string ImageName { get; set; } = "";
        public string ContentType { get; set; } = "";
        public string? ImgData { get; set; }
    }
    public class clsTicketUserImage
    {
        public int empno { get; set; } = 0;
        public string empemail { get; set; } = "";
        public string ImageName { get; set; } = "";
        public string ContentType { get; set; } = "";
        public string? ImgData { get; set; }
    }
    public class UserSaveModel
    {
        public int id { get; set; }
        public string? UserId { get; set; }
        public string? UserName { get; set; }
        public string? UserEmail { get; set; }
        public string? UserRole { get; set; }
        public string? companyid { get; set; }
    }

}
