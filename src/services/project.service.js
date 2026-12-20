import prisma from "../config/database.js";

export const createProject = async ({name,description,ownerId})=>{
    const project = await prisma.project.create({
        data: {
            name,
            description,
            ownerId,
        },
    });
    return project;
}


export const getUserProjects = async (userId) => {
  const projects = await prisma.project.findMany({
    where: {
      OR: [
        { ownerId: userId },
        {
          members: {
            some: {
              userId: userId,
            },
          },
        },
      ],
    },
    include: {
      owner: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return projects;
};
