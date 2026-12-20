
import { createProject,getUserProjects } from "../services/project.service.js";

export const create = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name || typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Project name is required",
      });
    }

    const project = await createProject({
      name: name.trim(),
      description:
        typeof description === "string" && description.trim()
          ? description.trim()
          : null,
      ownerId: req.user.userId,
    });

    return res.status(201).json({
      success: true,
      message: "Project created successfully",
      data: project,
    });
  } catch (error) {
    console.error("Create project error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

export const getProjects = async(req,res)=>{
    try{
        const userId = req.user.userId;

        const projects = await getUserProjects(userId);

        return res.status(200).json({
            success: true,
            message: "Project fetched successfully",
            count: projects.length,
            data: projects,
        });
    }catch(error){
        console.error("get projects error:",error);

        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        })
    }
};