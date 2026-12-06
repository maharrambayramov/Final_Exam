import React from "react";
import "./Footer.css";
import {
  DribbbleOutlined,
  BehanceOutlined,
  FacebookOutlined,
  HeartOutlined,
  TwitterOutlined,
} from "@ant-design/icons";

const Footer = () => {
  return (
    <div>
      <div className="footer">
        <div className="upf">
          <div className="upleft">
            <h3>Top Products</h3>
            <ul className="upflist">
              <li>Managed Website</li>
              <li>Manage Reputation</li>
              <li>Power Tools</li>
              <li>Marketing Service</li>
            </ul>
          </div>
          <div className="upcenter">
            <h3>Newsletter</h3>
            <p className="upfp">
              You can trust us. we only send promo offers, not a single spam.
            </p>
            <div className="upinput">
              <input
                type="text"
                name=""
                id=""
                placeholder="ENTER EMAIL"
                className="inputup"
              />
              <button className="upbtn">SUBCRIBE</button>
            </div>
          </div>
          <div className="upright">
            <h3>Instragram Feed</h3>
            <div className="upimg">
              <img
                src="https://robohash.org/feed1.png?size=120x120&set=set3"
                alt="Robot"
              />
              <img
                src="https://robohash.org/feed2.png?size=120x120&set=set3"
                alt="Robot"
              />
              <img
                src="https://robohash.org/feed3.png?size=120x120&set=set3"
                alt="Robot"
              />
              <img
                src="https://robohash.org/feed4.png?size=120x120&set=set3"
                alt="Robot"
              />
              <img
                src="https://robohash.org/feed5.png?size=120x120&set=set3"
                alt="Robot"
              />
              <img
                src="https://robohash.org/feed6.png?size=120x120&set=set3"
                alt="Robot"
              />
              <img
                src="https://robohash.org/feed7.png?size=120x120&set=set3"
                alt="Robot"
              />
              <img
                src="https://robohash.org/feed8.png?size=120x120&set=set3"
                alt="Robot"
              />
            </div>
          </div>
        </div>
        <div className="downf">
          <p className="downp">
            Copyright ©2023 All rights reserved | This template is made with
            <HeartOutlined className="heart" /> by Colorlib
          </p>
          <div className="downicons">
            <FacebookOutlined className="downicon" />
            <TwitterOutlined className="downicon" />
            <DribbbleOutlined className="downicon" />
            <BehanceOutlined className="downicon" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
