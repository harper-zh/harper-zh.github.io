<script setup>

const folder = '/images/thesis/'
const fabrication = [
  { file: 'parametric-toolpaths.jpg', caption: 'Straight and sinusoidal layers alternate. Amplitude sets the lateral offset, frequency sets the number of cycles, and phase shifts successive sinusoidal layers.' },
  { file: 'robotic-printing.jpg', caption: 'The robot prints several panels in a circular array, giving each layer time to cool between passes. Photograph from Zhang and Hua (eCAADe, 2025).' },
]
const sensitivity = [
  { file: 'angular-sensitivity.png', caption: 'Variation in angular sensitivity across specimens, compared across ten optical descriptors.' },
  { file: 'directional-sensitivity.png', caption: 'Sensitivity to incident polar angle and azimuth, normalized separately for each directional measure.' },
]
const predictions = [
  { file: 'angular-interpolation.png', caption: 'Predicted and measured optical descriptors at held-out angular configurations.' },
  { file: 'luminance-reconstruction.png', caption: 'Measured luminance maps (top), reconstructed maps (middle), and spatial differences (bottom).' },
  { file: 'specimen-validation.png', caption: 'Cross-specimen validation: prediction accuracy, comparison with a mean-response baseline, and prediction-interval coverage.' },
  { file: 'contrast-prediction.png', caption: 'Measured texture contrast, GPR prediction, and estimated uncertainty across toolpath frequency and phase. Circles indicate measured geometries.' },
]
const models = [
  { title: 'Angular interpolation · MLP', description: 'A multilayer perceptron maps toolpath frequency and phase, together with incident and viewing directions, to ten optical descriptors. It estimates responses at unmeasured angular configurations within the measured specimen and angular domains.', result: 'The result shouwed an overall R² of approximately 0.85 on held-out angular configurations.', figures: predictions.slice(0, 1) },
  { title: 'Luminance-map reconstruction · MLP + CAE', description: 'This model predicts the spatial distribution of transmitted luminance from toolpath geometry and lighting/viewing directions, showing where bright regions form and how they are arranged across the image. It extends prediction from ten summary descriptors to a luminance map. An MLP maps these physical conditions to a compact representation learned by a convolutional autoencoder (CAE), whose decoder produces the 128 × 128 map.', result: 'Mean structural similarity (SSIM) was approximately 0.60. The model recovered the broad arrangement of bright regions, while smoothing sharp boundaries and missing some localized highlights and fine detail.', figures: predictions.slice(1, 2) },
  { title: 'Cross-specimen prediction · Gaussian process regression', description: 'Separate Gaussian process regression (GPR) models predict each optical descriptor from toolpath frequency and phase within each angular bin, returning both a predicted mean and an uncertainty estimate. Leave-one-specimen-out validation used 18 sinusoidal specimens; the straight-path reference was excluded.', result: 'GPR improved on a mean-response baseline for anisotropy and texture contrast, but its benefit varied across descriptors. Prediction intervals covered fewer held-out observations than their nominal 95% level. This is a proof of concept for cross-specimen prediction, with uncertainty estimates that require further calibration.', figures: predictions.slice(2) },
]
</script>
<template>
  <article class="project-page transparency-page">
    <header class="project-header">
      <h1>Programmable Anisotropic Transparency</h1>
      <p class="project-subtitle">Optical Characterization of 3D-Printed PCTG Panels through Automated Batch Measurement
        and Machine Learning</p>
      <div class="project-meta"><span>Master’s thesis · Southeast University · Dec. 2024–Apr.
          2026</span><span>Supervisor: Prof. Hao Hua</span></div>
    </header>
    <figure class="specimen-overview">
      <a href="/images/thesis/retained-specimens.jpg" target="_blank" rel="noopener">
        <img src="/images/thesis/retained-specimens.jpg" width="3844" height="848"
          alt="Eighteen printed PCTG specimens with varying toolpath frequency and phase, arranged in two rows." />
      </a>
    </figure>
    <section class="project-section">
      <h2>Research question</h2>
      <p>How is the
        anisotropic morphology of transparent panels resultant from the bespoke 3D-printing toolpath
        associated with the light propagation behavior through the inhomogeneous medium?</p>

    </section>
    <section class="project-section">
      <h2>Parametric design &amp; robotic fabrication</h2>
      <p>Multiple panel specimens were generated from a parametric sinusoidal model and printed in
        transparent PCTG using robotic fused granulate fabrication (FGF). A six-axis robot extruded PCTG pellets along
        alternating straight and sinusoidal paths.
      </p>
      <div class="figure-pair fabrication-pair">
        <figure v-for="fig in fabrication" :key="fig.file">
          <a :href="folder + fig.file" target="_blank" rel="noopener">
            <img :src="folder + fig.file" :alt="fig.caption" loading="lazy" />
          </a>
          <figcaption>{{ fig.caption }}</figcaption>
        </figure>
      </div>
    </section>
    <section class="project-section">
      <h2>Automated optical measurement</h2>
      <p>We selected the 2 mm amplitude group for measurement. A robot repositioned each specimen between a fixed
        directional light source and camera, sampling different incident and viewing configurations. Multi-exposure
        photographs were combined into HDR luminance maps, producing an angle-indexed optical dataset.</p>
      <div class="figure-pair">
        <figure><a href="/images/thesis/measurement-setup.png" target="_blank" rel="noopener"><img
              src="/images/thesis/measurement-setup.png"
              alt="Robot-mounted specimen between the light source and camera" loading="lazy" /></a>
          <figcaption>Optical measurement setup.</figcaption>
        </figure>
        <figure><a href="/images/thesis/measurement-hardware.png" target="_blank" rel="noopener"><img
              src="/images/thesis/measurement-hardware.png"
              alt="Connections between the robot controller, camera trigger and lighting system" loading="lazy" /></a>
          <figcaption>Positioning and camera synchronization.</figcaption>
        </figure>
      </div>
    </section>
    <section class="project-section">
      <h2>Angular sensitivity</h2>
      <p>Each luminance map was represented by ten descriptors combining FFT-based spatial-frequency features, GLCM
        texture measures, and global luminance statistics. Sensitivity analysis compared their variation across
        incident-angle bins; the associated viewing direction remained part of each measured configuration.</p>
      <p>Low- and high-frequency energy ratios showed the most consistent sensitivity to angle. Anisotropy, dominant
        frequency direction and luminance kurtosis varied more between specimens.</p>
      <div class="figure-pair sensitivity-pair">
        <figure v-for="fig in sensitivity" :key="fig.file">
          <a :href="folder + fig.file" target="_blank" rel="noopener"><img :src="folder + fig.file" :alt="fig.caption"
              loading="lazy" /></a>
          <figcaption>{{ fig.caption }}</figcaption>
        </figure>
      </div>
    </section>
    <section class="project-section">
      <h2>Prediction &amp; validation</h2>
      <p>Three complementary modeling tasks link geometry and angular conditions to optical descriptors or spatial
        luminance maps.</p>
      <section v-for="model in models" :key="model.title" class="model-section">
        <h3>{{ model.title }}</h3>
        <p>{{ model.description }}</p>
        <p class="muted">{{ model.result }}</p>
        <figure v-for="fig in model.figures" :key="fig.file" class="thesis-figure">
          <a :href="folder + fig.file" target="_blank" rel="noopener"><img :src="folder + fig.file" :alt="fig.caption"
              loading="lazy" /></a>
          <figcaption>{{ fig.caption }}</figcaption>
        </figure>
      </section>
    </section>
    <section class="project-section">
      <h2>Scope &amp; limitations</h2>
      <p>The experiments cover one sinusoidal toolpath family. Robot reach, collision avoidance, illumination and camera
        visibility limit the angular range. Predictions for other toolpaths or directions outside that range require
        further measurements.</p>
    </section>
  </article>
</template>

<style scoped>
.project-header,
.project-subtitle,
.project-section>p {
  max-width: none;
}

.project-subtitle {
  font-size: 14px;
}

.project-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 32px;
  margin-top: 18px;
  font-size: 12px;
  color: #676767;
}

.model-section {
  margin-top: 28px;
  padding-top: 24px;
  border-top: 1px solid var(--line);
}

.model-section h3 {
  margin-bottom: 12px;
}

.model-section p+p {
  margin-top: 12px;
}

.sensitivity-pair img {
  height: auto;
  aspect-ratio: 2.2;
  object-fit: contain;
  background: #fff;
}

.fabrication-pair img {
  height: auto;
  aspect-ratio: 3 / 2;
  object-fit: contain;
}
</style>
