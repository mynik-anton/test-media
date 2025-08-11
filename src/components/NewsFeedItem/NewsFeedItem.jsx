import { Card, Tag } from "antd";
import { memo } from "react";

const NewsFeedItem = ({ item }) => {
  console.log("render-item-id:", item.id);
  return (
    <Card title={"ID=" + item.id + ", " + item.title} variant="outlined" style={{ marginBottom: "20px" }}>
      <p
        style={{
          overflow: "hidden",
          display: "-webkit-box",
          WebkitLineClamp: 3,
          WebkitBoxOrient: "vertical",
        }}
      >
        {item.body}
      </p>
      <div style={{ margin: "20px 0" }}>
        {item.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>
      <p>
        👍 {item.reactions.likes} | 👎 {item.reactions.dislikes}
      </p>
    </Card>
  );
};

export default memo(NewsFeedItem);
