// Where each project's pictures and clips live: assets/projects/<id>/
const folder = (project) => `assets/projects/${project.id}`;

export const iconSrc = (project) => `${folder(project)}/icon.${project.images.format}`;
export const screenshotSrc = (project, number) => `${folder(project)}/screen-${number}.${project.images.format}`;
export const clipSrc = (project, clip) => `${folder(project)}/clips/${clip}.mp4`;
export const clipPoster = (project, clip) => `${folder(project)}/clips/${clip}.jpg`;
