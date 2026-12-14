<%@ Page Title="התחברות" Language="C#" MasterPageFile="~/Site.Master" AutoEventWireup="true" CodeBehind="SignIn.aspx.cs" Inherits="WebApplication2.SignIn" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="server">
    <script src="SignIn.js"></script>
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="MainContent" runat="server">
    <div class="main-title">התחברות</div>

    <div class="signin-container">
        <table class="form-table">
            <tr>
                <td>
                    <label>ID</label>
                    <input type="text" id="id" name="id" placeholder="9 digits" />
                    <span class="field-error" id="idMsg"></span>
                </td>
                <td>
                    <label>Password</label>
                    <input type="password" id="upass" name="upass" placeholder="At least 6 characters" />
                    <span class="field-error" id="upassMsg"></span>
                </td>
            </tr>
        </table>

        <input type="submit" name="submit" value="Sign In" class="signin-btn" onclick="return CheckForm();" />
    </div>
</asp:Content>