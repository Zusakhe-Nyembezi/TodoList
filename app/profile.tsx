import { Text, View, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const borderRadius = 10;
const primaryColor = '#517889';
const secondaryColor = 'tomato';

const Profile = () => {
    const navigation    = useNavigation();
    return (
        <View style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false} style={{ width: '100%' }}>
                {/* Profile header */}
                <View style={styles.section1}>
                    <Image 
                        source={{ uri: 'https://via.placeholder.com/100' }} 
                        style={styles.avatar}
                    />
                    <Text style={styles.name}>Zusakhe Sivuyile Nyembezi</Text>
                    <Text style={styles.email}>@zusakhe.nn</Text>
                    <TouchableOpacity style={styles.editBtn} >
                        <Text style={styles.editText}>Edit Profile</Text>
                    </TouchableOpacity>
                </View>

                {/* About / Projects / Qualifications */}
                <Text style={styles.heading}>About</Text>
                <View style={styles.section2}>
                    <TouchableOpacity style={styles.setting} >
                        <Ionicons name="call-outline" size={24} style={styles.icon} />
                        <Text style={styles.settingText}>Contact</Text>
                        <Ionicons name="chevron-forward" size={20} color="#888" />
                    </TouchableOpacity>
                    
                    <TouchableOpacity style={styles.setting} >
                        <MaterialIcons name="work-outline" size={23} style={styles.icon} />
                        <Text style={styles.settingText}>Projects</Text>
                        <Ionicons name="chevron-forward" size={20} color="#888" />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.setting}>
                        <Ionicons name="school-outline" size={24} style={styles.icon} />
                        <Text style={styles.settingText}>Qualifications</Text>
                        <Ionicons name="chevron-forward" size={20} color="#888" />
                    </TouchableOpacity>
                </View>

                {/* App Settings */}
                <Text style={styles.heading}>Settings</Text>
                <View style={styles.section3}>
                    <TouchableOpacity style={styles.setting}>
                        <Ionicons name="notifications-outline" size={25} style={styles.icon} />
                        <Text style={styles.settingText}>Notifications</Text>
                        <Ionicons name="chevron-forward" size={20} color="#888" />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.setting}>
                        <Ionicons name="settings-outline" size={25} style={styles.icon} />
                        <Text style={styles.settingText}>Settings</Text>
                        <Ionicons name="chevron-forward" size={20} color="#888" />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.setting}>
                        <Ionicons name="log-out-outline" size={25} color="tomato" style={styles.logoutIcon}/>
                        <Text style={[styles.settingText, { color: 'tomato' }]}>Logout</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </View>
    );
}   

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'aliceblue',
    },

    section1: {
        alignItems: 'center',
        padding: 20,
        width: '94%',
        backgroundColor: 'transparent',
        marginTop: 40,
        marginBottom: 40,
        alignSelf: 'center',
        borderRadius: borderRadius,
    },
    section2: {
        backgroundColor: 'white',
        width: '94%',
        alignSelf: 'center',
        padding: 20,
        marginBottom: 20,
        borderRadius: borderRadius,
        shadowColor: primaryColor,
        shadowOffset: { width: 10, height: 7, },
        shadowOpacity: .5,
        shadowRadius: 3.84,
    },
    section3: { 
        backgroundColor: 'white',
        width: '94%',
        alignSelf: 'center',
        padding: 20,
        marginBottom: 60,
        borderRadius: borderRadius,
        shadowColor: primaryColor,
        shadowOffset: { width: 10, height: 7, },
        shadowOpacity: .5,
        shadowRadius: 3.84,
    },

    // Profile
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginBottom: 10,
        backgroundColor: 'lightgray',
    },
    name: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    email: {
        color: 'gray',
        marginBottom: 10,
    },
    editBtn: {
        backgroundColor: secondaryColor,
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 20,
    },
    editText: {
        color: 'white',
        fontWeight: 'bold',
    },

    // Settings
    setting: {
        flexDirection: 'row',
        padding: 15,
    },
    settingText: {
        fontSize: 16,
        flex: 1,
        color: primaryColor,
        marginLeft: 10,
        paddingTop: 6,
    },
    heading : {
        color: primaryColor,
        fontWeight: '500',
        margin: 5,
        marginLeft: 15,
    },

    //icons
    icon: {
        color: primaryColor,
        marginLeft: -22,
    },
    logoutIcon: {
        color: secondaryColor,
        marginLeft: -22,
    },
});

export default Profile;