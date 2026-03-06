import { icons } from "@/constants/icons";
import React from "react";
import { Image, TextInput, View } from "react-native";

interface props {
  onPress?: () => void;
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
}
const SearchBar = ({ onPress, placeholder, value, onChangeText }: props) => {
  return (
    <View className="flex-row items-center bg-dark-200 rounded-full px-5 py-4">
      <Image
        source={icons.search}
        tintColor="#ab8bff"
        resizeMode="contain"
        style={{ width: 15, height: 15 }}
      />
      <TextInput
        onPress={onPress}
        placeholder={placeholder}
        placeholderTextColor="#a8b5db"
        onChangeText={onChangeText}
        value={value}
        className="flex-1 ml-2 text-white"
      />
    </View>
  );
};

export default SearchBar;
