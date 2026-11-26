<%@ Page Title="התחברות" Language="C#" MasterPageFile="~/Site.Master" AutoEventWireup="true" CodeBehind="SignIn.aspx.cs" Inherits="WebApplication2.SignIn" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="server">
    <script src="SignIn.js"></script>
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="MainContent" runat="server">
    <div class="main-title">התחברות</div>
    
    <div class="signin-container">
        <div class="input-group">
            <label for="id">ID</label>
            <input type="text" id="id" name="id" placeholder="Enter ID" />
        </div>

        <div class="input-group">
            <label for="password">Password</label>
            <input type="password" id="password" name="password" placeholder="Password" />
        </div>

        <div id="errorMsg" style="color: red;"></div>

        <input type="submit" name="submit" value="Sign In" class="signin-btn" onclick="return validateForm();" />
    </div>
</asp:Content>