import { useState } from "react"
import { TextInput, View, StyleSheet } from "react-native"


export default function SearchBar() {

    const [search, setSearch] = useState('')

    return (
        <View style={styles.searchWrapper}>
            <TextInput
                style={styles.searchBar}
                placeholder="Search here..."
                value={search}
            // onChangeText={handleSearch}
            />

        </View>
    )
}

const styles = StyleSheet.create({
    searchWrapper: {
        alignItems: 'center',
        backgroundColor: 'transparent',
    },
    searchBar: {
        height: 40,
        width: '90%',
        borderWidth: 2,
        marginTop: 30,
        paddingHorizontal: 10,
        borderRadius: 8,
        borderColor: '#ffc672',
        backgroundColor: '#fcdeb2',
    },
})