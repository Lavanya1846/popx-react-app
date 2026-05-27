import "../style/AccountPage.css";

function AccountPage() {
  return (
    <div className="app-container">
      <div className="account-header">
        Account Settings
      </div>

      <div className="account-content">
        <div className="profile-section">
          <img
            src="https://i.pravatar.cc/150?img=12"
            alt="profile"
            className="profile-image"
          />

          <div>
            <h3 className="profile-name">Marry Doe</h3>

            <p className="profile-email">
              marrydoe@gmail.com
            </p>
          </div>
        </div>

        <p className="profile-text">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing
          Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut
          Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>
      </div>
    </div>
  );
}

export default AccountPage;