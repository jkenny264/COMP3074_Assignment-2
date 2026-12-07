import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    View,
    Pressable,
    TextInput,
    Button
} from 'react-native';

export default function HomeScreen({ navigation, onPress }) {


    // Input Texts
    const [hoursWorkedText, setHoursWorkedText] = React.useState('');
    const [hourlyRateText, setHourlyRateText] = React.useState('');
    const [taxRateText, setTaxRateText] = React.useState('');

    // Output Texts
    const [resultText, setResultText] = React.useState('Output:');
    const [payText, setPayText] = React.useState('------------');
    const [overtimePayText, setOvertimePayText] = React.useState('------------');
    const [totalPayText, setTotalPayText] = React.useState('------------');
    const [taxPayText, setTaxPayText] = React.useState('------------');

    function calculatePay() {

        const hoursWorked = Number(hoursWorkedText);
        const hourlyRate = Number(hourlyRateText);
        const taxRate = Number(taxRateText);

        let pay = 0.0
        let overtimePay = 0.0
        let totalPay = 0.0
        let taxPay = 0.0
            
        if (
            hoursWorkedText.trim() === '' ||
            hourlyRateText.trim() === '' ||
            taxRateText.trim() === '' ||
            isNaN(hoursWorked) ||
            isNaN(hourlyRate) ||
            isNaN(taxRate)
        ) {
            setResultText("Invalid input. Please Try again.");
            setPayText("------------");
            setOvertimePayText("------------");
            setTotalPayText("------------");
            setTaxPayText("------------");
            return;
        } else if (hoursWorked <= 40) {
            pay = hoursWorked * hourlyRate
        } else {
            pay = 40 * hourlyRate
            overtimePay = ((hoursWorked - 40)*hourlyRate*1.5)
        }


        totalPay = pay + overtimePay
        taxPay = pay * taxRate

        setResultText("Output:");
        setPayText("Non-overtime pay: $" + pay.toFixed(2));
        setOvertimePayText("Overtime pay: $" + overtimePay.toFixed(2));
        setTotalPayText("Total pay: $" + totalPay.toFixed(2));
        setTaxPayText("Tax paid: $" + taxPay.toFixed(2));
        
        return;
    }


    return (
        <View>
            <Pressable
                style={{backgroundColor: 'lightblue', borderWidth: 1, alignItems: 'center' }}
                onPress={() => navigation.navigate('About')}
            >
                <Text>Go to About (Click Here)</Text>
            </Pressable>

            <Text>Please fill in the following values:</Text>

            <Text>Number of hours worked:</Text>
            <TextInput
                style={{ height: 40, borderColor: 'gray', borderWidth: 1 }}
                onChangeText={text => setHoursWorkedText(text)}
                value={hoursWorkedText}
            />

            <Text>Hourly rate:</Text>
            <TextInput
                style={{ height: 40, borderColor: 'gray', borderWidth: 1 }}

                onChangeText={text => setHourlyRateText(text)}
                value={hourlyRateText}
            />

            <Text>Tax rate:</Text>
            <TextInput
                style={{ height: 40, borderColor: 'gray', borderWidth: 1 }}

                onChangeText={text => setTaxRateText(text)}
                value={taxRateText}
            />
            <Button
                onPress={calculatePay}
                title="Calculate! (click here)"
                color="#6699ff"
                accessibilityLabel="Learn more about this purple button"
            />
            <Text>

                {resultText}
                {"\n"}
                {"\n"}
                {payText}
                {"\n"}
                {overtimePayText}
                {"\n"}
                {totalPayText}
                {"\n"}
                {taxPayText}
                {"\n"}
                {"\n"}
                {"\n"}

            </Text>


        </View>
    );

}

const styles = StyleSheet.create({
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
    },
    message: {
        marginTop: 12,
    },
    error: {
        color: '#b00020',
        textAlign: 'center',
    },
});