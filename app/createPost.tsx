import { postData } from "@/services/api";
import { addLocalPost } from "@/services/local-posts";
import { Stack, router } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, ScrollView, Text, TextInput, View } from "react-native";

export default function CreatePostScreen() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [userId, setUserId] = useState("1");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    const trimmedTitle = title.trim();
    const trimmedBody = body.trim();
    const numericUserId = Number(userId);

    if (!trimmedTitle || !trimmedBody || !userId.trim()) {
      Alert.alert("Missing fields", "Please fill in title, body, and user ID.");
      return;
    }

    if (Number.isNaN(numericUserId) || numericUserId <= 0) {
      Alert.alert("Invalid user ID", "User ID must be a positive number.");
      return;
    }

    try {
      setIsSubmitting(true);

      const res = await postData({
        title: trimmedTitle,
        body: trimmedBody,
        userId: numericUserId,
      });

      if (res.status === 201) {
        const localPost = addLocalPost({
          title: trimmedTitle,
          body: trimmedBody,
          userId: numericUserId,
        });

        router.replace({
          pathname: "/",
          params: {
            createdId: String(localPost.id),
            createdTitle: localPost.title,
            createdBody: localPost.body,
            createdUserId: String(localPost.userId),
          },
        });
        return;
      }

      Alert.alert("Error", "Failed to create a new post.");
    } catch (error) {
      console.log("Error creating post", error);
      Alert.alert("Error", "Failed to create a new post.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <Stack.Screen options={{ title: "Create Post" }} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 14 }}>
        <Text style={{ fontSize: 24, fontWeight: "bold" }}>Add a new post</Text>

        <View style={{ gap: 6 }}>
          <Text style={{ fontWeight: "600" }}>Title</Text>
          <TextInput
            value={title}
            onChangeText={setTitle}
            placeholder="Enter post title"
            style={{
              borderWidth: 1,
              borderColor: "#cbd5e1",
              borderRadius: 10,
              paddingHorizontal: 12,
              paddingVertical: 10,
            }}
          />
        </View>

        <View style={{ gap: 6 }}>
          <Text style={{ fontWeight: "600" }}>Body</Text>
          <TextInput
            value={body}
            onChangeText={setBody}
            placeholder="Write your post content"
            multiline
            textAlignVertical="top"
            style={{
              borderWidth: 1,
              borderColor: "#cbd5e1",
              borderRadius: 10,
              paddingHorizontal: 12,
              paddingVertical: 10,
              minHeight: 120,
            }}
          />
        </View>

        <View style={{ gap: 6 }}>
          <Text style={{ fontWeight: "600" }}>User ID</Text>
          <TextInput
            value={userId}
            onChangeText={setUserId}
            placeholder="Enter user ID"
            keyboardType="numeric"
            style={{
              borderWidth: 1,
              borderColor: "#cbd5e1",
              borderRadius: 10,
              paddingHorizontal: 12,
              paddingVertical: 10,
            }}
          />
        </View>

        <Pressable
          onPress={handleSubmit}
          disabled={isSubmitting}
          style={{
            backgroundColor: "#2563eb",
            padding: 14,
            borderRadius: 10,
            marginTop: 8,
          }}>
          <Text style={{ color: "#fff", textAlign: "center", fontWeight: "bold" }}>
            {isSubmitting ? "Submitting..." : "Create post"}
          </Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}
