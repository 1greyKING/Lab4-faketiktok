import React from "react";

const UploadInfo = ({ video }) => {
  if (!video) return null;
  return (
    <div className="upload-info">
      <h4>Upload Info</h4>
      <p>
        <strong>User:</strong> @{video.username}
      </p>
      <p>
        <strong>Description:</strong> {video.description}
      </p>
      <p>
        <strong>Song:</strong> {video.song}
      </p>
      <p>
        <strong>Likes:</strong> {video.likes}
      </p>
      <p>
        <strong>Comments:</strong> {video.comments}
      </p>
      <p>
        <strong>Saves:</strong> {video.saves}
      </p>
      <p>
        <strong>Shares:</strong> {video.shares}
      </p>
    </div>
  );
};

export default UploadInfo;
