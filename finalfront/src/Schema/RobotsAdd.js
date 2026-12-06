import * as yup from "yup";

export const RobotsAdd = yup.object().shape({
  image: yup.string(),
  name: yup.string().trim().required(),
  title: yup.string().trim().required(),
});
