import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Dimensions,
  StatusBar,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';

const { width } = Dimensions.get('window');

export default function Home({ navigation }) {
  const theme = {
    bg: '#000000',
    card: '#1A1A1A',
    text: '#FFFFFF',
    sub: '#AAAAAA',
    accent: '#5c51ac',
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }}>
      <StatusBar barStyle="light-content" backgroundColor={theme.bg} />

      <ScrollView showsVerticalScrollIndicator={false}>

        <View style={styles.heroContainer}>
          <Image
            source={require('../assets/limkokwing.jpeg')}
            style={styles.heroImage}
          />

          <View style={styles.heroOverlay}>
            <Text style={styles.heroTitle}>
              Creating Tomorrow’s Leaders
            </Text>

            <Text style={styles.heroSubtitle}>
              Discover innovative programmes designed for the future.
            </Text>

            <TouchableOpacity
              style={[styles.ctaButton, { backgroundColor: theme.accent }]}
              onPress={() => navigation.navigate('Faculties')}
            >
              <Text style={styles.ctaText}>Explore Faculties</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.quizCard, { backgroundColor: theme.card }]}
          onPress={() => navigation.navigate('Quiz')}
        >
          <Text style={styles.quizTitle}> Take Career Quiz</Text>
          <Text style={styles.quizSubtitle}>
            Find the best course for you
          </Text>
        </TouchableOpacity>

        <View style={styles.aboutSection}>
  <Text style={[styles.sectionTitle, { color: theme.text }]}>
    About Limkokwing University
  </Text>

  <View style={styles.cardRow}>

    <View style={[styles.aboutCard, { backgroundColor: theme.card }]}>
      <Text style={[styles.cardText, { color: theme.sub }]}>
        Limkokwing University of Creative Technology in Lesotho offers
        industry-driven programmes designed to equip students with
        practical skills. The institution emphasizes creativity,
        innovation, and global competitiveness.
      </Text>
    </View>

    <View style={[styles.aboutCard, { backgroundColor: theme.card }]}>
      <Text style={[styles.cardText, { color: theme.sub }]}>
        Students are prepared for real-world challenges through modern
        teaching approaches and exposure to international standards.
        The university continues to shape future leaders in technology
        and creative industries.
      </Text>
    </View>

  </View>
</View>

        <View style={[styles.footer, { backgroundColor: theme.card }]}>
          <Text style={[styles.footerTitle, { color: theme.text }]}>
            Contact Us
          </Text>

          <Text style={[styles.footerText, { color: theme.sub }]}>
             Maseru, Lesotho
          </Text>
          <Text style={[styles.footerText, { color: theme.sub }]}>
             +266 2222 0000
          </Text>
          <Text style={[styles.footerText, { color: theme.sub }]}>
            info@limkokwing.ac.ls
          </Text>

          <Text style={[styles.footerSubText, { color: theme.sub }]}>
            © 2026 Limkokwing University of Creative Technology Lesotho
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  heroContainer: {
    height: 260,
    marginBottom: 20,
  },

  heroImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  heroTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },

  heroSubtitle: {
    color: '#EAEAEA',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 15,
  },

  ctaButton: {
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
  },

  ctaText: {
    color: '#f3f2f2',
    fontWeight: 'bold',
  },

  quizCard: {
    marginHorizontal: 15,
    padding: 18,
    borderRadius: 15,
    marginBottom: 20,
  },

  quizTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },

  quizSubtitle: {
    color: '#AAAAAA',
    fontSize: 13,
  },

  aboutSection: {
  marginHorizontal: 15,
  marginBottom: 25,
},

cardRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
},

aboutCard: {
  width: '48%',
  padding: 15,
  borderRadius: 15,
},

cardText: {
  fontSize: 13,
  lineHeight: 20,
},

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  columnText: {
    width: '48%',
    fontSize: 13,
    lineHeight: 20,
  },

  footer: {
    padding: 20,
    alignItems: 'center',
    marginHorizontal: 15,
    borderRadius: 15,
  },

  footerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  footerText: {
    fontSize: 13,
    marginBottom: 5,
  },

  footerSubText: {
    fontSize: 11,
    marginTop: 10,
    textAlign: 'center',
  },
});