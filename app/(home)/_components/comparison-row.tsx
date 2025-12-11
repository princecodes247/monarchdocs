import { Check, X } from "lucide-react";

function ComparisonRow({ feature, checklist}: {
    feature: string, checklist?: Array<boolean>
}) {
    return (
        <tr className="hover:bg-white/5 transition-colors">
            <td className="p-4 font-medium text-foreground/90 border-b border-white/5">{feature}</td>
            {
                checklist?.map((check, index) => {
                    return (
                        <td key={index} className="p-4 text-center border-b border-white/5">
                            {check ? (
                                <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-green-500/20 text-green-500">
                                    <Check className="w-5 h-5" />
                                </div>
                            ) : (
                                <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-red-500/20 text-red-500">
                                    <X className="w-5 h-5" />
                                </div>
                            )}
                        </td>
                    );
                })
            }
        </tr>
    );
}

export default ComparisonRow