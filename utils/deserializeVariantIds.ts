import { Sdk } from '@contentstack/personalize-edge-sdk/dist/sdk'

export function deserializeVariantIds (personalizationSDK : Sdk | undefined) : string {
    try {
        if(!personalizationSDK) return ''
        
        // Use getVariantAliases method from the SDK
        const variantAliases = personalizationSDK.getVariantAliases()
        return variantAliases.join(',')
    } catch (err) {
        console.error('Error while deserializing variant ids : ', err)
        return ''
    }
}