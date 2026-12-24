# Arthur Modyman’s Ten Second Portfolio

Select **Play 10s** to see the introduction and nine projects for one second each. The closing slide stays on screen with a link to the full portfolio.

The site runs on [localhost:6464](http://localhost:6464). Docker publishes Nginx on the host’s IPv4 loopback interface. The existing Cloudflare Tunnel can forward public requests there.

## Run locally

From this directory with Docker Engine and the Compose plugin installed, run

```sh
docker compose up --build --detach --wait
```

Run the same command after editing the site. Use `docker compose logs --tail=50` to inspect logs and `docker compose down` to remove the local deployment.

## Connect Cloudflare Tunnel

For [a dashboard-managed tunnel](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/get-started/create-remote-tunnel/), add a published application route on your existing tunnel. Pick a new hostname, select HTTP and set the service address to `127.0.0.1:6464`. The complete origin URL is `http://127.0.0.1:6464`.

The Docker image includes the opening portrait from `photos/art-439kb.jpg`. Keep `portfolio.es9.app` serving the original portfolio. This site links to it and loads five project screenshots from it. The remaining four screenshots come from `artresume.web.app`.

This setup assumes `cloudflared` runs directly on the Docker host. If it runs in a separate container, attach that container to the `arthur-portfolio_default` network and use `http://portfolio:8080` as its origin. Keep the tunnel credentials with `cloudflared` outside this repository.

## Deploy from GitHub

1. On the same host, [register a Linux self-hosted runner](https://docs.github.com/en/actions/how-tos/manage-runners/self-hosted-runners/add-runners) under **Settings → Actions → Runners**. Keep the default labels and add the [custom label](https://docs.github.com/en/actions/how-tos/manage-runners/self-hosted-runners/use-in-a-workflow) `portfolio` only to the deployment host.
2. Give the runner account access to the local Docker daemon, Docker Compose with `--wait`, and `curl`. Run the runner as a service. Use a trusted private repository and protect the default branch. [GitHub’s runner security guidance](https://docs.github.com/en/actions/reference/security/secure-use#hardening-for-self-hosted-runners) explains the risk of untrusted workflows on persistent hosts.
3. Push the files, including `.github/workflows/deploy.yml`, to the default branch. To redeploy manually, select **Actions → Deploy portfolio → Run workflow** on that branch.

The workflow builds on the host, waits for Nginx to become healthy, and checks the local tunnel origin. It leaves the container running after the job exits. To roll back a change, revert the commit on the default branch.
