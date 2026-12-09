import { PasswordService } from './password.service';

describe('PasswordService', () => {
  const service = new PasswordService();

  it('hashes passwords and verifies the correct password', async () => {
    const hash = await service.hash('correct horse battery');
    expect(hash).not.toContain('correct horse battery');
    await expect(service.verify('correct horse battery', hash)).resolves.toBe(true);
  });

  it('rejects an incorrect password', async () => {
    const hash = await service.hash('correct horse battery');
    await expect(service.verify('incorrect password', hash)).resolves.toBe(false);
  });

  it('rejects malformed password hashes', async () => {
    await expect(service.verify('password', 'plaintext')).resolves.toBe(false);
  });
});
