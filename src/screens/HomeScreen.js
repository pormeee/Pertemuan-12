import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';

import * as Notifications from 'expo-notifications';

const posts = [
  {
    id: '1',
    username: 'zhaikalr',
    caption: '😎',
    image: require('../../assets/foto3.jpeg'),
    likes: 120,
  },

  {
    id: '2',
    username: 'pormee',
    caption: 'cutie',
    image: require('../../assets/foto2.jpeg'),
    likes: 89,
  },

  {
    id: '3',
    username: 'zayeet',
    caption: 'gorgeous',
    image: require('../../assets/foto1.jpeg'),
    likes: 250,
  },
];

export default function HomeScreen() {

  const likePost = () => {
    Alert.alert(
      'Liked ❤️',
      'Kamu menyukai postingan ini'
    );
  };

  return (
    <View style={styles.container}>

      <View style={styles.headerRow}>

        <Text style={styles.header}>
            SocMeds
        </Text>

        <TouchableOpacity
            style={styles.notifButton}

            onPress={async () => {

            await Notifications.requestPermissionsAsync();

            Alert.alert(
                'Pesan Baru 📩',
                'Halo dari SocMeds!'
            );
            }}
        >

            <Text style={styles.notifText}>
            🔔
            </Text>

        </TouchableOpacity>

        </View>

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}

        renderItem={({ item }) => (

          <View style={styles.card}>

            <View style={styles.userRow}>
              <View style={styles.avatar} />

              <Text style={styles.username}>
                {item.username}
              </Text>
            </View>

            <Image
              source={item.image}
              style={styles.postImage}
            />

            <View style={styles.actionRow}>

              <TouchableOpacity
                onPress={likePost}
              >
                <Text style={styles.like}>
                  ❤️ Like
                </Text>
              </TouchableOpacity>

            </View>

            <Text style={styles.likes}>
              {item.likes} likes
            </Text>

            <Text style={styles.caption}>
              <Text style={{
                fontWeight: 'bold',
              }}>
                {item.username}
              </Text>

              {' '}
              {item.caption}
            </Text>

          </View>

        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },

  header: {
    fontSize: 28,
    fontWeight: 'bold',
    padding: 20,
    color: '#007bff',
  },

  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  notifButton: {
    backgroundColor: 'white',
    width: 45,
    height: 45,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
  },
    
  notifText: {    
    fontSize: 22,
    },

  card: {
    backgroundColor: 'white',
    marginHorizontal: 15,
    marginBottom: 20,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 4,
  },

  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#007bff',
    marginRight: 10,
  },

  username: {
    fontWeight: 'bold',
    fontSize: 16,
  },

  postImage: {
    width: '100%',
    height: 300,
  },

  actionRow: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    paddingTop: 15,
  },

  like: {
    fontSize: 16,
    color: 'red',
    fontWeight: 'bold',
  },

  likes: {
    fontWeight: 'bold',
    paddingHorizontal: 15,
    paddingTop: 10,
  },

  caption: {
    paddingHorizontal: 15,
    paddingVertical: 15,
    fontSize: 14,
  },

});