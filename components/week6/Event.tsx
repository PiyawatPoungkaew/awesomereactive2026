import { useEffect, useState } from "react";
import { FlatList, Image, Text, View } from "react-native";

export default function Event(props: any) {
  const [events, setEvents] = useState<any[]>([]);

  const loadEvents = async () => {
    try {
      let text = await fetch(
        "https://raw.githubusercontent.com/arc6828/myreactnative/master/assets/json/events.json"
      );
      let data = await text.json();
      console.log("Load Events : ", data);
      setEvents(data);
    } catch (error) {
      console.log("ERROR : ", error);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  return (
    <View style={props.style}>
      <Text style={{ fontSize: 20 }}>Up Coming Events</Text>
      <Text style={{ color: "grey", marginBottom: 10 }}>
        What's the Worst That Could Happen
      </Text>
      <FlatList
        horizontal={true}
        data={events}
        renderItem={({ item }: any) => (
          <View style={{ marginRight: 10, width: 250 }}>
            <Image
              style={{
                width: 250,
                height: 180,
                borderTopLeftRadius: 10,
                borderTopRightRadius: 10,
              }}
              source={{ uri: item.uri }}
            />
            <View
              style={{
                flexDirection: "row",
                borderBottomLeftRadius: 10,
                borderBottomRightRadius: 10,
                borderWidth: 1,
                borderColor: "lightgrey",
                backgroundColor: "lightyellow",
              }}
            >
              <View style={{ padding: 10 }}>
                <Text style={{ fontSize: 16, color: "red", textAlign: "center" }}>{item.month}</Text>
                <Text style={{ fontSize: 14, color: "grey", textAlign: "center" }}>{item.date}</Text>
              </View>
              <View style={{ padding: 10, flex: 1 }}>
                <Text style={{ fontSize: 18, color: "black" }}>{item.title}</Text>
                <Text style={{ color: "grey" }}>{item.datetime}</Text>
                <Text style={{ color: "grey" }}>{item.place}</Text>
              </View>
            </View>
          </View>
        )}
        keyExtractor={(item: any) => item.id}
      />
    </View>
  );
}