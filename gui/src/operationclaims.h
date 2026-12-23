#pragma once
// Explicitly audited privileged operations. Unclassified helpers continue to
// use their original backend locks; this is not a system-wide hardware lock.
#include <string_view>
#include <vector>
namespace operations {
enum class Resource { CpuCurve, CoSearchProtection };
enum class Access { Read, Write };
struct Claim { Resource resource; Access access; };
struct RequestClaims { std::vector<Claim> claims; bool recoveryOverride=false; };
inline bool conflicts(const Claim &a,const Claim &b){return a.resource==b.resource&&(a.access==Access::Write||b.access==Access::Write);}
inline RequestClaims classify(std::string_view helper,std::string_view op){
    using R=Resource;using A=Access;
    if(helper=="ryzen-curve-optimizer-helper"){
        if(op=="probe"||op=="read_curve"||op=="curve_capabilities"||op=="advanced_read")return {{{R::CpuCurve,A::Read}},false};
        if(op=="advanced_trial"||op=="advanced_preset"||op=="set_coall"||op=="set_coper_batch"||op=="trial_apply"||op=="trial_keep")return {{{R::CpuCurve,A::Write}},false};
        if(op=="reset"||op=="trial_revert"||op=="trial_status")return {{{R::CpuCurve,A::Write}},true};
    }
    return {};
}
} // namespace operations
