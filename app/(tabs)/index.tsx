import { getPosts } from "@/services/api";
import { getLocalPosts } from "@/services/local-posts";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

type Post = {
  id: number;
  userId: number;
  title: string;
  body: string;
};

export default function HomeScreen() {
  const { createdId, createdTitle, createdBody, createdUserId } = useLocalSearchParams<{
    createdId?: string;
    createdTitle?: string;
    createdBody?: string;
    createdUserId?: string;
  }>();
  const [posts, setPosts] = useState<Post[]>([]);

  const createdPost = useMemo(
    () =>
      createdId && createdTitle && createdBody && createdUserId
        ? {
            id: Number(createdId),
            title: createdTitle,
            body: createdBody,
            userId: Number(createdUserId),
          }
        : null,
    [createdBody, createdId, createdTitle, createdUserId]
  );

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const res = await getPosts();
        if (res.status === 200) {
          const fetchedPosts: Post[] = res.data;
          const localPosts = getLocalPosts();
          const localIds = new Set(localPosts.map((post) => post.id));

          setPosts([...localPosts, ...fetchedPosts.filter((post) => !localIds.has(post.id))]);
        } else {
          console.log("Error fetching posts");
        }
      } catch (error) {
        console.log("Error fetching posts", error);
      }
    };

    loadPosts();
  }, [createdPost]);

  useEffect(() => {
    if (!createdPost) {
      return;
    }

    setPosts((currentPosts) => {
      const remainingPosts = currentPosts.filter((post) => post.id !== createdPost.id);
      return [createdPost, ...remainingPosts];
    });
  }, [createdPost]);

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        <Pressable
          style={{
            backgroundColor: "#2563eb",
            padding: 14,
            borderRadius: 10,
            marginBottom: 8,
          }}
          onPress={() => router.push("/createPost")}>
          <Text style={{ color: "#fff", textAlign: "center", fontWeight: "bold" }}>
            Add a new post
          </Text>
        </Pressable>
        {posts.map((post) => (
          <Pressable
            key={post.id}
            style={{ padding: 12, borderWidth: 1, borderRadius: 8 }}
            onPress={() =>
              router.push({
                pathname: "/postDetail",
                params: {
                  id: String(post.id),
                  userId: String(post.userId),
                },
              })
            }
          >
            <Text style={{ fontWeight: "bold", marginBottom: 4 }}>
              {post.title}
            </Text>
            <Text numberOfLines={2}>{post.body}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}
