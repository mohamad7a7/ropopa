<script setup>
defineProps({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  eyebrow: { type: String, default: 'ROSHAN POULAD PARS' }
})
</script>

<template>
  <div style="display:flex;flex-direction:column;justify-content:space-between;width:1200px;height:630px;padding:66px 74px;background:#101b1c;color:#f4f2ec;font-family:Inter,Arial,sans-serif;position:relative;overflow:hidden;box-sizing:border-box;">
    <div style="display:flex;justify-content:space-between;align-items:center;z-index:2;">
      <div style="display:flex;align-items:center;gap:16px;">
        <div style="width:58px;height:58px;display:flex;align-items:center;justify-content:center;border:2px solid #d6a45c;color:#d6a45c;font-size:31px;font-weight:800;">R</div>
        <div style="display:flex;flex-direction:column;gap:5px;">
          <div style="font-size:23px;font-weight:800;letter-spacing:5px;">ROPOPA</div>
          <div style="font-size:12px;letter-spacing:3px;color:#aab3ae;">ENGINEERING · COMMERCE · DESIGN</div>
        </div>
      </div>
      <div style="font-size:14px;letter-spacing:3px;color:#d6a45c;">{{ eyebrow }}</div>
    </div>

    <div style="display:flex;flex-direction:column;gap:22px;max-width:930px;z-index:2;">
      <div style="width:66px;height:4px;background:#d6a45c;"></div>
      <div style="font-size:62px;line-height:1.12;font-weight:800;letter-spacing:-1px;">{{ title }}</div>
      <div style="font-size:25px;line-height:1.4;color:#c1c9c2;max-width:850px;">{{ description }}</div>
    </div>

    <div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid #344342;padding-top:20px;z-index:2;">
      <div style="font-size:14px;letter-spacing:4px;color:#aab3ae;">INDUSTRIAL SOLUTIONS · IRAN</div>
      <div style="font-size:18px;font-weight:700;color:#d6a45c;">ropopa.com ↗</div>
    </div>

    <div style="position:absolute;width:460px;height:460px;border:1px solid #31413e;border-radius:50%;right:-135px;top:75px;"></div>
    <div style="position:absolute;width:330px;height:330px;border:1px solid #31413e;border-radius:50%;right:-70px;top:140px;"></div>
    <div style="position:absolute;width:190px;height:190px;background:#d6a45c;opacity:0.07;border-radius:50%;right:0;top:210px;"></div>
  </div>
</template>
