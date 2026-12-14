<%@ Page Title="הרשמה" Language="C#" MasterPageFile="~/Site.Master" AutoEventWireup="true" CodeBehind="SignUp.aspx.cs" Inherits="WebApplication2.SignUp" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="server">
    <script src="SignUp.js"></script>
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="MainContent" runat="server">
    <div class="main-title">הרשמה</div>

    <div class="signup-container">
        <table class="form-table">
            <tr>
                <td>
                    <label>1. ID</label>
                    <input type="text" id="id" name="id" placeholder="9 digits" />
                    <span class="field-error" id="idMsg"></span>
                </td>
                <td>
                    <label>2. First Name</label>
                    <input type="text" id="fName" name="fName" placeholder="Enter first name" />
                    <span class="field-error" id="fNameMsg"></span>
                </td>
            </tr>
            <tr>
                <td>
                    <label>3. Last Name</label>
                    <input type="text" id="lName" name="lName" placeholder="Enter last name" />
                    <span class="field-error" id="lNameMsg"></span>
                </td>
                <td>
                    <label>4. Gender</label>
                    <div class="radio-group">
                        <span class="radio-item">
                            <input type="radio" id="male" name="gender" value="male" />
                            <label>Male</label>
                        </span>
                        <span class="radio-item">
                            <input type="radio" id="female" name="gender" value="female" />
                            <label>Female</label>
                        </span>
                        <span class="radio-item">
                            <input type="radio" id="other" name="gender" value="other" />
                            <label>Other</label>
                        </span>
                    </div>
                    <span class="field-error" id="genderMsg"></span>
                </td>
            </tr>
            <tr>
                <td>
                    <label>5. Phone Number</label>
                    <input type="text" id="phone" name="phone" placeholder="0501234567" />
                    <span class="field-error" id="phoneMsg"></span>
                </td>
                <td>
                    <label>6. Password</label>
                    <input type="password" id="upass" name="upass" placeholder="At least 6 characters" />
                    <span class="field-error" id="upassMsg"></span>
                </td>
            </tr>
            <tr>
                <td>
                    <label>7. Birth Year</label>
                    <input type="text" id="birthYear" name="birthYear" placeholder="2010" />
                    <span class="field-error" id="birthYearMsg"></span>
                </td>
                <td>
                    <label>8. Favorite Animal</label>
                    <select id="favoriteAnimal" name="favoriteAnimal">
                        <option value="">-- Choose an animal --</option>
                        <option value="dog">Dog</option>
                        <option value="cat">Cat</option>
                        <option value="ferret">Ferret</option>
                        <option value="rabbit">Rabbit</option>
                        <option value="bird">Bird</option>
                        <option value="other">Other</option>
                    </select>
                    <span class="field-error" id="favoriteAnimalMsg"></span>
                </td>
            </tr>
            <tr>
                <td>
                    <label>9. Pet's Name</label>
                    <input type="text" id="petName" name="petName" placeholder="Buddy" />
                    <span class="field-error" id="petNameMsg"></span>
                </td>
                <td>
                    <label>10. Number of Pets You Own</label>
                    <input type="number" id="petCount" name="petCount" placeholder="0 - 50" />
                    <span class="field-error" id="petCountMsg"></span>
                </td>
            </tr>
        </table>

        <input type="submit" name="submit" value="Sign Up" class="signup-btn" onclick="return CheckForm();" />
    </div>
</asp:Content>