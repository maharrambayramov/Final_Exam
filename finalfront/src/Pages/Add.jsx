import React from "react";
import { RobotsAdd } from "../Schema/RobotsAdd";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Helmet } from "react-helmet";
import { useNavigate } from "react-router-dom";
import { addRobot } from "../api";

const Add = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(RobotsAdd) });

  // Field names now match the schema and the back end: image, name, title
  const onSubmit = async (values) => {
    const robot = await addRobot(values);
    navigate(`/robot/${robot._id}`);
  };

  return (
    <div className="add">
      <Helmet>
        <title>Add a robot | Robotics</title>
      </Helmet>
      <h3>Let's go! Add a robot</h3>
      <div className="form">
        <form onSubmit={handleSubmit(onSubmit)}>
          <label htmlFor="name">Name</label>
          <input id="name" type="text" {...register("name")} />
          {errors.name && <span className="error">Name is required</span>}

          <label htmlFor="title">Description</label>
          <input id="title" type="text" {...register("title")} />
          {errors.title && <span className="error">Description is required</span>}

          <label htmlFor="image">Image URL (optional)</label>
          <input id="image" type="text" placeholder="Leave empty for a generated robot picture" {...register("image")} />

          <button type="submit" disabled={isSubmitting}>Add</button>
        </form>
      </div>
    </div>
  );
};

export default Add;
