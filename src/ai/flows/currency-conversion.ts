'use server';

/**
 * @fileOverview Currency conversion flow using Genkit.
 *
 * - convertCurrency - A function that converts an amount from one currency to another.
 * - ConvertCurrencyInput - The input type for the convertCurrency function.
 * - ConvertCurrencyOutput - The return type for the convertCurrency function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ConvertCurrencyInputSchema = z.object({
  amount: z.number().describe('The amount to convert.'),
  fromCurrency: z.string().describe('The currency to convert from (e.g., USD).'),
  toCurrency: z.string().describe('The currency to convert to (e.g., EUR).'),
});
export type ConvertCurrencyInput = z.infer<typeof ConvertCurrencyInputSchema>;

const ConvertCurrencyOutputSchema = z.object({
  convertedAmount: z.number().describe('The converted amount in the target currency.'),
});
export type ConvertCurrencyOutput = z.infer<typeof ConvertCurrencyOutputSchema>;

export async function convertCurrency(input: ConvertCurrencyInput): Promise<ConvertCurrencyOutput> {
  return convertCurrencyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'currencyConversionPrompt',
  input: {schema: ConvertCurrencyInputSchema},
  output: {schema: ConvertCurrencyOutputSchema},
  prompt: `You are a currency conversion expert. Convert the given amount from one currency to another.

Amount: {{{amount}}}
From Currency: {{{fromCurrency}}}
To Currency: {{{toCurrency}}}

Provide the converted amount in the following JSON format:
{
  "convertedAmount": "converted amount"
}
`,
});

const convertCurrencyFlow = ai.defineFlow(
  {
    name: 'convertCurrencyFlow',
    inputSchema: ConvertCurrencyInputSchema,
    outputSchema: ConvertCurrencyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
