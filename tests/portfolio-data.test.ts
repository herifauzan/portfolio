import test from 'node:test';
import assert from 'node:assert/strict';
import {
  personalInfo,
  projectsData,
  experiencesData,
  certificationsData,
  educationData,
  publicationsData,
  skillGroupsData
} from '../src/data/portfolioData.ts';

test('personalInfo has required bilingual fields and valid contact info', () => {
  assert.ok(personalInfo.name.includes('Heri Fauzan'));
  assert.match(personalInfo.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  assert.ok(personalInfo.role.id && personalInfo.role.en);
  assert.ok(personalInfo.bio.id && personalInfo.bio.en);
  assert.ok(personalInfo.stats.length > 0);
});

test('certificationsData contains exact 13 unique verified certifications without TOGAF', () => {
  assert.equal(certificationsData.length, 13, 'Expected exactly 13 certifications');
  const ids = new Set(certificationsData.map((c) => c.id));
  assert.equal(ids.size, certificationsData.length, 'Certification IDs must be unique');

  for (const cert of certificationsData) {
    assert.ok(cert.name.trim().length > 0, `Missing name on ${cert.id}`);
    assert.ok(cert.issuer.trim().length > 0, `Missing issuer on ${cert.id}`);
    assert.ok(cert.code.trim().length > 0, `Missing code on ${cert.id}`);
    assert.ok(cert.learningTopics.length > 0, `Missing learningTopics on ${cert.id}`);
    assert.doesNotMatch(cert.name, /TOGAF/i, 'TOGAF must not appear in certifications');
    assert.doesNotMatch(cert.officialTitle, /TOGAF/i, 'TOGAF must not appear in certification titles');
  }
});

test('educationData accurately reflects ITB and Universitas Bakrie without Binus', () => {
  const institutions = educationData.map((e) => e.institution);
  assert.ok(
    institutions.some((inst) => /Institut Teknologi Bandung|ITB/i.test(inst)),
    'Education must include Institut Teknologi Bandung (ITB)'
  );
  assert.ok(
    institutions.some((inst) => /Universitas Bakrie/i.test(inst)),
    'Education must include Universitas Bakrie'
  );
  for (const inst of institutions) {
    assert.doesNotMatch(inst, /Binus|Bina Nusantara/i, 'Education must not reference Binus');
  }
});

test('projectsData has unique IDs, bilingual copy, metrics, and techStack', () => {
  assert.ok(projectsData.length >= 12, 'Expected full enterprise project portfolio');
  const ids = new Set(projectsData.map((p) => p.id));
  assert.equal(ids.size, projectsData.length, 'Project IDs must be unique');

  for (const project of projectsData) {
    assert.ok(project.title && project.titleEn, `Missing bilingual title on ${project.id}`);
    assert.ok(project.overview.id && project.overview.en, `Missing bilingual overview on ${project.id}`);
    assert.ok(project.techStack.length > 0, `Missing techStack on ${project.id}`);
    assert.ok(project.metrics.length > 0, `Missing metrics on ${project.id}`);
  }
});

test('experiencesData, publicationsData, and skillGroupsData are valid and unique', () => {
  const expIds = new Set(experiencesData.map((e) => e.id));
  assert.equal(expIds.size, experiencesData.length, 'Experience IDs must be unique');
  assert.ok(publicationsData.length > 0, 'Publications must not be empty');
  assert.equal(skillGroupsData.length, 4, 'Expected 4 structured skill domains');
});
