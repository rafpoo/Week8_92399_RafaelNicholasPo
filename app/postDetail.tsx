import { getPostComments, getPostDetail, getUserDetail } from "@/services/api";
import { getLocalPostById } from "@/services/local-posts";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";

type User = {
  name: string;
  email: string;
};

type Post = {
  title: string;
  body: string;
};

type Comment = {
  id: number;
  name: string;
  email: string;
  body: string;
};

export default function PostDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { userId } = useLocalSearchParams<{ userId: string }>();

  const [user, setUser] = useState<User | null>(null);
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      if (!id) {
        return;
      }

      const numericId = Number(id);
      const numericUserId = Number(userId);
      const localPost = getLocalPostById(numericId);

      try {
        if (localPost) {
          setPost(localPost);
          setComments([]);

          if (numericUserId >= 1 && numericUserId <= 10) {
            const userRes = await getUserDetail(numericUserId);

            if (userRes.status === 200) {
              setUser(userRes.data);
            }
          } else {
            setUser({
              name: `Local user ${numericUserId}`,
              email: "Not available for local posts",
            });
          }

          return;
        }

        const [postRes, userRes, commentsRes] = await Promise.all([
          getPostDetail(numericId),
          getUserDetail(numericUserId),
          getPostComments(numericId),
        ]);

        if (postRes.status === 200) {
          setPost(postRes.data);
        }

        if (userRes.status === 200) {
          setUser(userRes.data);
        }

        if (commentsRes.status === 200) {
          setComments(commentsRes.data);
        }
      } catch (error) {
        console.log("Error fetching post detail page data", error);
      }
    };

    fetchData();
  }, [id, userId]);

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
        <View style={{ borderWidth: 1, borderRadius: 10, padding: 16 }}>
          <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 10 }}>
            {post?.title}
          </Text>
          <Text style={{ fontSize: 16, lineHeight: 22 }}>{post?.body}</Text>
        </View>

        <View style={{ borderWidth: 1, borderRadius: 10, padding: 16 }}>
          <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 8 }}>
            Post created by
          </Text>
          <Text>Name: {user?.name}</Text>
          <Text>Email: {user?.email}</Text>
        </View>

        <View style={{ gap: 12 }}>
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>Comments</Text>
          {comments.length === 0 ? (
            <Text>No comments available for this post.</Text>
          ) : null}
          {comments.map((comment) => (
            <View
              key={comment.id}
              style={{ borderWidth: 1, borderRadius: 10, padding: 12 }}>
              <Text style={{ fontWeight: "bold", marginBottom: 4 }}>{comment.name}</Text>
              <Text style={{ color: "#2563eb", marginBottom: 8 }}>{comment.email}</Text>
              <Text>{comment.body}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
