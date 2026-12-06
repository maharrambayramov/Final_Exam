import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { Spin } from "antd";
import { getRobot } from "../api";
import "./css/DetailPage.css";

const DetailPage = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getRobot(id)
      .then(setPost)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="detail"><Spin size="large" /></div>;
  if (!post) return <div className="detail"><p>Robot not found. <Link to="/">Back to home</Link></p></div>;

  return (
    <div className="detail">
      <Helmet>
        <title>{`${post.name} | Robotics`}</title>
      </Helmet>
      <div className="page">
        <img src={post.image} alt={post.name} />
      </div>
      <div className="hea">
        <h6>{post.name}</h6>
        <p>{post.title}</p>
        <Link to="/">← Back</Link>
      </div>
    </div>
  );
};

export default DetailPage;
